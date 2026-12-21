#!/usr/bin/env python3
"""Content Designer builder: lesson.json -> one self-contained HTML page (+ optional m4a, VTT/SRT, SCORM zip).

  python3 build.py --extract "Published lesson.html" > lesson.json     (recover the editable source)
  python3 build.py lesson.json "Out.html" [--brand brand.json] [--narration voice.mp3]
          [--sidecars DIR] [--scorm 1.2|2004] [--frames DIR] [--check] [--tts-script turns.json]
          [--script storyboard.md] [--quiet]

Checks the design (timing, captions, questions, branching, contrast), resolves every animation time
against the narration (measured from the voice file, or estimated from the words), builds the
walkthrough "watch" film from its steps, mixes the narration into m4a, writes subtitles, packages
SCORM and, with --check, renders still frames and runs the page's self-test in headless Chromium.
"""
import json, sys, os, re, html, base64, subprocess, tempfile, shutil, zipfile, glob, math, copy, argparse, datetime

HERE = os.path.dirname(os.path.abspath(__file__))
ENGINE_VERSION = "1.0.0"
CPS = 14.5          # estimated speaking rate, characters per second (en-GB neural voice, normal pace)
LEAD, GAP, TAIL = 0.6, 0.45, 0.9
CAP_MAX = 84        # characters per caption cue (two lines of about 42)
ERR, WARN, INFO = [], [], []

def err(m): ERR.append(m)
def warn(m): WARN.append(m)

# ------------------------------------------------------------------ text helpers
ABBR = {"mr", "mrs", "ms", "dr", "e.g", "i.e", "etc", "no", "st", "vs", "approx", "inc", "ltd", "plc"}
def sentences(text):
    if isinstance(text, list):
        out = []
        for t in text: out += sentences(t)
        return out
    text = re.sub(r"\s+", " ", str(text or "")).strip()
    if not text: return []
    out, cur, i = [], "", 0
    toks = re.split(r"(\s+)", text)
    for k, tok in enumerate(toks):
        cur += tok
        if re.search(r"[.!?]['\"\u2019\u201d)]?$", tok):
            word = re.sub(r"[.!?'\"\u2019\u201d)]+$", "", tok).lower()
            nxt = toks[k + 2] if k + 2 < len(toks) else ""
            if word in ABBR or not nxt or not re.match(r"[A-Z0-9\"'\u201c\u2018(]", nxt):
                if not nxt: pass
                else: continue
            out.append(cur.strip()); cur = ""
    if cur.strip(): out.append(cur.strip())
    return out

def plain(s): return re.sub(r"\*\*|==", "", str(s or ""))

def chunk(text, maxlen=CAP_MAX):
    text = plain(text).strip()
    if len(text) <= maxlen: return [text]
    mid = len(text) / 2
    best, bestscore = None, 1e9
    for m in re.finditer(r"[,;:\u2013\u2014-]\s|\s", text):
        pos = m.end()
        a, b = text[:pos].strip(), text[pos:].strip()
        if not a or not b: continue
        score = abs(pos - mid) - (12 if m.group(0)[0] in ",;:\u2013\u2014-" else 0)
        if score < bestscore: best, bestscore = pos, score
    if best is None: return [text[:maxlen], text[maxlen:]]
    return chunk(text[:best], maxlen) + chunk(text[best:], maxlen)

def tts_text(s, pron):
    s = plain(s)
    for k, v in (pron or {}).items():
        s = re.sub(r"(?<![\w])" + re.escape(k) + r"(?![\w])", v, s)
    return s

# ------------------------------------------------------------------ colour contrast
def lum(hexc):
    hexc = hexc.lstrip("#")
    if len(hexc) == 3: hexc = "".join(c * 2 for c in hexc)
    r, g, b = (int(hexc[i:i + 2], 16) / 255 for i in (0, 2, 4))
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
def contrast(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)

def check_theme(t):
    rows = []
    S = t.get("surfaces", {})
    def chk(name, fg, bgc, need):
        if not fg or not bgc: return
        c = contrast(fg, bgc); rows.append((name, fg, bgc, round(c, 2), need))
        if c < need: err(f"contrast {name}: {fg} on {bgc} is {c:.2f}:1, needs {need}:1")
    for sn, s in S.items():
        chk(f"{sn} text", s.get("ink"), s.get("bg"), 4.5)
        chk(f"{sn} secondary text", s.get("muted"), s.get("bg"), 4.5)
        chk(f"{sn} card text", s.get("cardInk") or s.get("ink"), s.get("card"), 4.5)
        if sn != "light": chk(f"{sn} focus text (kickers)", s.get("focus"), s.get("bg"), 4.5)
        chk(f"{sn} step marks", s.get("markInk"), s.get("mark"), 4.5)
        chk(f"{sn} own messages", s.get("bubbleInk"), s.get("bubble"), 4.5); chk(f"{sn} own message names", s.get("bubbleName"), s.get("bubble"), 4.5)
    cap = t.get("caption", {}); chk("captions", cap.get("ink"), cap.get("bg"), 4.5)
    ch = t.get("chrome", {}); chk("player bar", ch.get("ink"), ch.get("bg"), 4.5)
    chk("player focus ring", ch.get("focusRing"), ch.get("bg"), 3.0)
    p = t.get("panel", {}); chk("question text", p.get("ink"), "#FFFFFF", 4.5); chk("question secondary", p.get("muted"), "#FFFFFF", 4.5)
    chk("correct feedback", t.get("ok"), "#FFFFFF", 4.5); chk("incorrect feedback", t.get("bad"), "#FFFFFF", 4.5)
    return rows

# ------------------------------------------------------------------ narration
def ffprobe_dur(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True)
    return float(r.stdout.strip() or 0)

def segments(mp3, expected):
    """Split a narration file into lines at the pauses between turns."""
    dur = ffprobe_dur(mp3)
    tried = []
    for noise in (-38, -35, -42, -32):
        for d in (0.48, 0.45, 0.52, 0.42, 0.56, 0.38):
            r = subprocess.run(["ffmpeg", "-hide_banner", "-i", mp3, "-af", f"silencedetect=noise={noise}dB:d={d}", "-f", "null", "-"], capture_output=True, text=True).stderr
            st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r)]
            en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r)]
            segs, a = [], 0.0
            for s0, e0 in zip(st, en):
                if s0 - a > 0.25: segs.append((a, s0))
                a = e0
            if dur - a > 0.25: segs.append((a, dur))
            tried.append(len(segs))
            if len(segs) == expected: return segs
    err(f"narration: found {sorted(set(tried))} lines at different pause settings, expected {expected}. Generate one turn per line.")
    return None

KBPS = 64
def mix(mp3, placements, total, out):
    """placements: [(a0, b0, start_in_part)] -> m4a of length total."""
    if not placements: return None
    parts, labels = [], []
    for k, (a0, b0, st) in enumerate(placements):
        d = int(round(st * 1000))
        parts.append(f"[0:a]atrim={a0:.3f}:{b0:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,adelay={d}|{d}[s{k}]")
        labels.append(f"[s{k}]")
    fc = ";".join(parts) + ";" + "".join(labels) + f"amix=inputs={len(labels)}:normalize=0,apad=whole_dur={total:.3f},atrim=0:{total:.3f},loudnorm=I=-18:TP=-2:LRA=11[o]"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-filter_complex", fc, "-map", "[o]", "-ac", "1", "-ar", "24000", "-c:a", "aac", "-b:a", f"{KBPS}k", "-movflags", "+faststart", out], check=True)
    return out

# ------------------------------------------------------------------ timing resolution
ANCH = re.compile(r"^\s*(s(\d+)(\.end)?|end|start)\s*([+-]\s*[\d.]+)?\s*$")
def resolve_val(v, anchors, dur=None):
    if isinstance(v, (int, float)): return float(v)
    if isinstance(v, str):
        m = ANCH.match(v)
        if not m: return v
        base = 0.0
        if m.group(1) == "end": base = dur if dur is not None else anchors.get("_end", 0)
        elif m.group(1) == "start": base = 0.0
        else:
            idx = int(m.group(2))
            key = f"s{idx}" + (".end" if m.group(3) else "")
            if key not in anchors:
                err(f"time anchor '{v}' refers to sentence {idx}, but the scene has {anchors.get('_n', 0)} sentences"); return 0.0
            base = anchors[key]
        off = float(m.group(4).replace(" ", "")) if m.group(4) else 0.0
        return round(base + off, 3)
    return v

def resolve_tree(o, anchors, dur=None):
    if isinstance(o, list): return [resolve_tree(x, anchors, dur) for x in o]
    if isinstance(o, dict):
        out = {}
        for k, v in o.items():
            if k in ("svg",) and isinstance(v, str):
                out[k] = re.sub(r'(data-(?:in|out|focus))="([^"]+)"', lambda m: f'{m.group(1)}="{resolve_val(m.group(2), anchors, dur)}"', v)
            elif (k in ("at", "until", "end") or k.endswith("At")) and not isinstance(v, bool):
                out[k] = [resolve_val(x, anchors, dur) for x in v] if isinstance(v, list) else resolve_val(v, anchors, dur)
            else:
                out[k] = resolve_tree(v, anchors, dur)
        return out
    return o

def max_time(o):
    m = 0.0
    if isinstance(o, list):
        for x in o: m = max(m, max_time(x))
    elif isinstance(o, dict):
        for k, v in o.items():
            if (k in ("at", "end") or k.endswith("At")) and isinstance(v, (int, float)) and not isinstance(v, bool): m = max(m, float(v))
            elif (k.endswith("At")) and isinstance(v, list): m = max([m] + [float(x) for x in v if isinstance(x, (int, float))])
            elif k == "svg" and isinstance(v, str):
                for t in re.findall(r'data-in="([\d.]+)"', v): m = max(m, float(t))
            else: m = max(m, max_time(v))
    return m

class Lines:
    """Ordered narration lines across the lesson, each with a duration and (optional) audio segment."""
    def __init__(self): self.items = []
    def add(self, text, key):
        self.items.append({"text": plain(text), "key": key, "dur": len(plain(text)) / CPS + 0.25, "seg": None}); return len(self.items) - 1

def place_sentences(sents, idxs, lines, lead=LEAD, gap=GAP):
    anchors, t, timing = {}, lead, []
    for n, (s, li) in enumerate(zip(sents, idxs), start=1):
        d = lines.items[li]["dur"]
        anchors[f"s{n}"] = round(t, 3); anchors[f"s{n}.end"] = round(t + d, 3)
        timing.append((t, d, li)); t += d + gap
    anchors["_n"] = len(sents)
    last_end = (timing[-1][0] + timing[-1][1]) if timing else 0.0
    return anchors, timing, last_end

def cues_for(timing, scene_start, lines, next_start=None):
    """One cue per chunk of each sentence; the last chunk stays up until the next sentence starts (at most 0.7 s more)."""
    out = []
    for k, (t, d, li) in enumerate(timing):
        text = lines.items[li]["text"]; chunks = chunk(text)
        total = sum(len(c) for c in chunks) or 1; st = scene_start + t
        nxt = scene_start + timing[k + 1][0] if k + 1 < len(timing) else scene_start + t + d + 0.7
        for j, c in enumerate(chunks):
            cd = d * len(c) / total
            end = st + cd if j < len(chunks) - 1 else min(nxt - 0.02, st + cd + 0.7)
            out.append({"start": round(st, 3), "end": round(end, 3), "text": c})
            st += cd
    return out

# ------------------------------------------------------------------ film parts
def build_film(part, lines, li_map):
    t0, scenes, cues, place = 0.0, [], [], []
    for si, sc in enumerate(part.get("scenes", [])):
        sents = sentences(sc.get("say", ""))
        idxs = li_map[(part["id"], si)]
        anchors, timing, last_end = place_sentences(sents, idxs, lines, sc.get("lead", LEAD), sc.get("gap", GAP))
        declared = sc.get("dur")
        need = max(last_end + sc.get("tail", TAIL), 2.0)
        sc2 = resolve_tree({k: v for k, v in sc.items() if k != "say"}, anchors, declared if isinstance(declared, (int, float)) else need)
        need = max(need, max_time(sc2) + 1.0)
        dur = float(declared) if isinstance(declared, (int, float)) else need
        if dur + 1e-6 < need:
            if declared is not None: warn(f"{part['id']} scene {si+1} ({sc.get('id', sc.get('kind'))}): {declared}s is too short for its narration and animations; extended to {need:.1f}s")
            dur = need
        sc2["dur"] = round(dur, 3)
        if sents: sc2["narration"] = " ".join(sents)
        sc2 = resolve_tree(sc2, anchors, dur)
        scenes.append(sc2)
        cues += cues_for(timing, t0, lines)
        for (t, d, li) in timing: place.append((li, t0 + t))
        t0 += dur
    return scenes, cues, place, t0

# ------------------------------------------------------------------ walkthrough watch film
def build_watch(part, lines, li_map):
    ui = part.get("ui") or {}
    state = copy.deepcopy(part.get("startState") or {"view": ui.get("start"), "values": {}})
    state.setdefault("values", {})
    scenes, cues, place, t0 = [], [], [], 0.0
    def add_scene(sc, key):
        nonlocal t0
        sents = sentences(sc.get("say", ""))
        idxs = li_map[key]
        anchors, timing, last_end = place_sentences(sents, idxs, lines)
        need = max(last_end + TAIL, 2.5)
        sc2 = resolve_tree({k: v for k, v in sc.items() if k != "say"}, anchors, need)
        need = max(need, max_time(sc2) + 1.0)
        sc2["dur"] = round(max(float(sc.get("dur", 0) or 0), need), 3)
        if sents: sc2["narration"] = " ".join(sents)
        scenes.append(sc2); cues.extend(cues_for(timing, t0, lines))
        for (t, d, li) in timing: place.append((li, t0 + t))
        t0 += sc2["dur"]
    if part.get("watchIntro"): add_scene(part["watchIntro"], (part["id"], "intro"))
    prev_target = None
    for i, st in enumerate(part.get("steps", [])):
        key = (part["id"], i)
        sents = sentences(st.get("say", ""))
        anchors, timing, last_end = place_sentences(sents, li_map[key], lines, 0.5)
        if timing:
            lt, ld, _ = timing[-1]; act = max(1.4, lt + ld * 0.55)
        else:
            act = 1.4
        if "actAt" in st: act = float(resolve_val(st["actAt"], anchors))
        target = st.get("target"); action = st.get("action", "click"); fid = target.split(":", 1)[1] if target and ":" in target else None
        before = copy.deepcopy(state); before.pop("toast", None); before.pop("open", None); before.pop("hover", None); before.pop("typingField", None)
        if action in ("type", "select", "check") and fid: before["focus"] = fid
        states = [{"at": 0, "state": before}]; typing = []; cursor = []; end_action = act + 1.2
        after = copy.deepcopy(before)
        if action == "click":
            after.pop("focus", None)
        elif action == "check":
            after["values"][fid] = True
        elif action == "type":
            val = st.get("value", "")
            typing_state = copy.deepcopy(before); typing_state["typingField"] = fid
            t_end = act + 0.25 + max(1.0, len(val) / 13.0)
            states.append({"at": round(act, 3), "state": typing_state})
            typing.append({"field": fid, "at": round(act + 0.25, 3), "end": round(t_end, 3), "text": val})
            after["values"][fid] = val; end_action = t_end + 0.6
        elif action == "select":
            val = st.get("value", "")
            o1 = copy.deepcopy(before); o1["open"] = fid
            o2 = copy.deepcopy(o1); o2["hover"] = val
            states.append({"at": round(act, 3), "state": o1}); states.append({"at": round(act + 0.55, 3), "state": o2})
            after["values"][fid] = val; end_action = act + 1.9
        for k, v in (st.get("then") or {}).items():
            if k == "values": after["values"].update(v)
            else: after[k] = v
        t_after = {"click": act + 0.15, "check": act + 0.1, "type": end_action - 0.6, "select": act + 1.15}.get(action, act + 0.15)
        states.append({"at": round(t_after, 3), "state": after})
        # cursor and camera
        first_to = prev_target or target
        cursor.append({"at": 0.0, "to": first_to, "dur": 0.0})
        cursor.append({"at": round(max(0.2, act - 0.85), 3), "to": target, "dur": 0.8, "click": action in ("click", "check", "select", "type")})
        if action == "select":
            cursor.append({"at": round(act + 0.45, 3), "to": f"option:{fid}:{st.get('value')}", "dur": 0.45, "click": True})
        cam = []
        if st.get("zoom", part.get("zoom", True)):
            cam.append({"at": 0.0, "region": prev_target or "full", "dur": 0.0})
            cam.append({"at": 0.25, "region": target, "dur": 1.0})
            if (st.get("then") or {}).get("view") or (st.get("then") or {}).get("toast"):
                cam.append({"at": round(t_after + 0.25, 3), "region": "full", "dur": 0.9})
        sc = {"kind": "screen", "id": st.get("id", f"step{i+1}"), "uiRef": part["id"], "states": states, "cursor": cursor, "camera": cam, "badge": f"Step {i+1} of {len(part.get('steps', []))}",
              "typing": typing, "transition": "none" if (i > 0 or not part.get("watchIntro")) else "fade", "alt": plain(st.get("say", ""))}
        if st.get("note"): sc["callouts"] = [{"at": round(t_after + 0.35, 3), "target": target, "text": st["note"]}]
        need = max(last_end + TAIL, end_action + 1.0, (t_after + 2.6) if st.get("note") else 0)
        sc["dur"] = round(need, 3)
        if sents: sc["narration"] = " ".join(sents)
        scenes.append(sc); cues.extend(cues_for(timing, t0, lines))
        for (t, d, li) in timing: place.append((li, t0 + t))
        t0 += need
        state = copy.deepcopy(after); state.pop("toast", None)
        prev_target = "full" if ((st.get("then") or {}).get("view") or (st.get("then") or {}).get("toast")) else target
    if part.get("watchEnd"): add_scene(part["watchEnd"], (part["id"], "end"))
    return scenes, cues, place, t0

# ------------------------------------------------------------------ validation
QTYPES = {"single", "multi", "truefalse", "order", "match"}
def validate(spec):
    ids = set()
    parts = spec["parts"]
    pid = [p.get("id") for p in parts]
    if len(set(pid)) != len(pid): err("part ids must be unique")
    for p in parts:
        k = p.get("kind")
        if k not in ("film", "walkthrough", "assessment", "scenario"): err(f"part {p.get('id')}: unknown kind {k}")
        if k == "film":
            sids = [s.get("id") for s in p.get("scenes", []) if s.get("id")]
            if len(set(sids)) != len(sids): err(f"part {p['id']}: scene ids must be unique")
            for i, s in enumerate(p.get("scenes", [])):
                if s.get("kind") not in ("title", "section", "statement", "bullets", "cards", "steps", "compare", "stat", "quote", "chat", "end", "custom", "screen"):
                    err(f"{p['id']} scene {i+1}: unknown kind {s.get('kind')}")
                if s.get("kind") == "custom" and not s.get("alt"): warn(f"{p['id']} scene {i+1}: custom illustration has no alt text")
                if s.get("kind") == "cards" and len(s.get("cards", [])) > 6: warn(f"{p['id']} scene {i+1}: more than 6 cards will be cramped")
                if s.get("kind") == "chat" and len(s.get("messages", [])) > 4: warn(f"{p['id']} scene {i+1}: more than 4 chat messages may run off the screen")
        if k == "walkthrough":
            ui = p.get("ui") or {}
            if not ui.get("views"): err(f"walkthrough {p['id']}: no ui views")
            fields, buttons, tabs = set(), set(), set()
            for vn, v in (ui.get("views") or {}).items():
                for t in v.get("tabs", []): tabs.add("tab:" + t)
                for b in v.get("blocks", []):
                    for f in b.get("fields", []): fields.add("field:" + f["id"])
                    for it in b.get("items", []) if b.get("type") == "buttons" else []: buttons.add("button:" + it["id"])
            navs = {"nav:" + n for n in ui.get("nav", [])}
            known = fields | buttons | tabs | navs
            for i, st in enumerate(p.get("steps", [])):
                if st.get("target") not in known and not str(st.get("target", "")).startswith(("block:", "row:", "toast")):
                    err(f"walkthrough {p['id']} step {i+1}: target '{st.get('target')}' is not on any screen")
                if st.get("action") == "select":
                    fid = st["target"].split(":", 1)[1]
                    opts = [o for v in ui.get("views", {}).values() for b in v.get("blocks", []) for f in b.get("fields", []) if f["id"] == fid for o in f.get("options", [])]
                    if st.get("value") not in opts: err(f"walkthrough {p['id']} step {i+1}: '{st.get('value')}' is not an option of {fid}")
                if not st.get("say"): warn(f"walkthrough {p['id']} step {i+1}: no narration (say)")
                if st.get("then", {}).get("view") and st["then"]["view"] not in ui.get("views", {}): err(f"walkthrough {p['id']} step {i+1}: view {st['then']['view']} not defined")
        if k == "assessment":
            bank = p.get("bank", [])
            objs = {o["id"] for o in p.get("objectives", [])}
            if not bank: err(f"assessment {p['id']}: empty bank")
            for q in bank:
                if q.get("id") in ids: err(f"question id {q.get('id')} is used twice")
                ids.add(q.get("id"))
                t = q.get("type")
                if t not in QTYPES: err(f"{q.get('id')}: unknown type {t}"); continue
                if objs and q.get("objective") not in objs: err(f"{q['id']}: objective {q.get('objective')} is not listed")
                if len(q.get("stem", "")) > 240: warn(f"{q['id']}: stem over 240 characters")
                if t in ("single", "multi"):
                    ops = q.get("options", []); nc = sum(1 for o in ops if o.get("correct"))
                    if len(ops) < 3: warn(f"{q['id']}: fewer than 3 options")
                    if t == "single" and nc != 1: err(f"{q['id']}: single choice needs exactly one correct option (has {nc})")
                    if t == "multi" and nc < 1: err(f"{q['id']}: multiple response needs at least one correct option")
                    for o in ops:
                        if len(o.get("text", "")) > 170: warn(f"{q['id']}: an option is over 170 characters")
                        if re.search(r"\b(all|none) of the above\b", o.get("text", ""), re.I): warn(f"{q['id']}: avoid 'all/none of the above'")
                    if not (q.get("why") or q.get("feedback") or all(o.get("why") for o in ops)): warn(f"{q['id']}: no feedback explaining the answer")
                if t == "truefalse" and not isinstance(q.get("answer"), bool): err(f"{q['id']}: true/false needs answer true or false")
                if t == "order" and len(q.get("items", [])) < 3: err(f"{q['id']}: ordering needs at least 3 items")
                if t == "match":
                    rs = [pp[1] for pp in q.get("pairs", [])]
                    if len(rs) < 3: err(f"{q['id']}: matching needs at least 3 pairs")
                    if len(set(rs)) != len(rs): err(f"{q['id']}: matching answers must be distinct")
            draw = min(p.get("draw", len(bank)), len(bank))
            if objs:
                per = math.ceil(draw / len(objs))
                for o in objs:
                    n = sum(1 for q in bank if q.get("objective") == o)
                    if n < per: warn(f"assessment {p['id']}: objective {o} has {n} questions; {per}+ needed for every draw to cover it")
                    if n < 2 * per: INFO.append(f"objective {o}: {n} questions in the bank (retries will repeat some)")
            for o, rem in (p.get("remediation") or {}).items():
                tp = next((x for x in parts if x["id"] == rem.get("part")), None)
                if not tp: err(f"remediation for {o}: part {rem.get('part')} not found"); continue
                if rem.get("scene") and tp["kind"] == "film" and rem["scene"] not in [s.get("id") for s in tp.get("scenes", [])]:
                    err(f"remediation for {o}: scene {rem['scene']} not found in {tp['id']}")
            pm = p.get("passMark", 80)
            if not (0 < pm <= 100): err(f"assessment {p['id']}: pass mark {pm} out of range")
        if k == "scenario":
            nodes = p.get("nodes", {})
            if p.get("start") not in nodes: err(f"scenario {p['id']}: start node missing")
            for nid, n in nodes.items():
                for c in n.get("choices", []):
                    if c.get("next") not in nodes: err(f"scenario {p['id']}: {nid} links to missing node {c.get('next')}")
                    if not c.get("feedback"): warn(f"scenario {p['id']}: a choice in {nid} has no feedback")
                if not n.get("end") and not n.get("choices"): err(f"scenario {p['id']}: node {nid} has no choices and is not an end")

# ------------------------------------------------------------------ outputs
def tc(t, sep="."):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h:02d}:{m:02d}:{s:06.3f}".replace(".", sep)
def two_lines(text):
    if len(text) <= 42: return text
    mid = len(text) // 2; sp = [m.start() for m in re.finditer(" ", text)]
    if not sp: return text
    b = min(sp, key=lambda p: abs(p - mid)); return text[:b] + "\n" + text[b + 1:]
def vtt(cues): return "WEBVTT\n\n" + "\n".join(f"{i+1}\n{tc(c['start'])} --> {tc(c['end'])}\n{two_lines(c['text'])}\n" for i, c in enumerate(cues))
def srt(cues): return "\n".join(f"{i+1}\n{tc(c['start'], ',')} --> {tc(c['end'], ',')}\n{two_lines(c['text'])}\n" for i, c in enumerate(cues))

def on_screen(s):
    bits = []
    for k in ("kicker", "number", "heading", "sub", "text", "note", "title", "meta", "label", "source", "by", "role"):
        if s.get(k) not in (None, ""): bits.append(plain(s[k]))
    if s.get("kind") == "stat" and s.get("value") is not None: bits.append(f"{s.get('prefix', '')}{s['value']}{s.get('suffix', '')}")
    for it in s.get("items", []) or []:
        bits.append(plain(it) if isinstance(it, str) else plain(it.get("text", "")) + (f" ({plain(it['sub'])})" if it.get("sub") else ""))
    for c in s.get("cards", []) or []: bits.append(plain(c.get("title", "")) + (": " + plain(c["text"]) if c.get("text") else ""))
    for c in s.get("steps", []) or []: bits.append((str(c.get("mark", "")) + " " + plain(c.get("title", ""))).strip() + (": " + plain(c["text"]) if c.get("text") else ""))
    for side in ("left", "right"):
        if s.get(side): bits.append(plain(s[side].get("title", "")) + ": " + "; ".join(plain(x if isinstance(x, str) else x.get("text", "")) for x in s[side].get("items", [])))
    for m in s.get("messages", []) or []: bits.append(f"{m.get('name') or m.get('from', '')}: {plain(m.get('text', ''))}")
    for co in s.get("callouts", []) or []:
        if co.get("text"): bits.append("Callout: " + plain(co["text"]))
    if s.get("kind") == "custom" and s.get("alt"): bits.append("[Illustration: " + plain(s["alt"]) + "]")
    if s.get("kind") == "screen" and s.get("badge"): bits.insert(0, s["badge"])
    return " · ".join(b for b in bits if b)

def storyboard(spec, path):
    L = [f"# {spec['title']} — storyboard and script", "", f"Version {spec.get('version', '1')} · {spec.get('date', '')}", ""]
    if spec.get("audience"): L += [f"**Audience:** {spec['audience']}", ""]
    if spec.get("objectives"): L += ["**Objectives**", ""] + [f"- {o['id']}: {o['text']}" for o in spec["objectives"]] + [""]
    if spec.get("checks"): L += ["## For the subject expert to check", ""] + [f"- [ ] {c}" for c in spec["checks"]] + [""]
    for p in spec["parts"]:
        L += [f"## {p.get('title', p['id'])} ({p['kind']})", ""]
        if p["kind"] in ("film", "walkthrough"):
            sc = p.get("scenes") if p["kind"] == "film" else p.get("watch")
            L += ["| # | Time | Scene | On screen | Narration and captions |", "|---|---|---|---|---|"]
            t = 0.0
            for i, s in enumerate(sc or []):
                on = on_screen(s)
                L.append(f"| {i+1} | {int(t//60)}:{int(t%60):02d} | {s.get('id', s.get('kind'))} | {on.replace('|', '/')} | {plain(s.get('narration', '')).replace('|', '/')} |")
                t += s.get("dur", 0)
            L.append("")
            if p["kind"] == "walkthrough":
                L += ["**Steps (Try it and Test yourself)**", ""] + [f"{i+1}. {plain(s.get('prompt') or s.get('say'))} — target `{s['target']}`, action {s.get('action', 'click')}" + (f", value “{s.get('value')}”" if s.get('value') else "") for i, s in enumerate(p.get("steps", []))] + [""]
        if p["kind"] == "assessment":
            L += [f"Draw {p.get('draw', len(p['bank']))} of {len(p['bank'])} · pass mark {p.get('passMark', 80)}% · {p.get('attempts', 3)} attempts", ""]
            for q in p["bank"]:
                L.append(f"**{q['id']}** ({q['type']}, {q.get('objective', '')}): {q['stem']}")
                for o in q.get("options", []): L.append(f"- {'✔' if o.get('correct') else '✘'} {o['text']}" + (f" — {o['why']}" if o.get('why') else ""))
                if q["type"] == "truefalse": L.append(f"- Answer: {q['answer']}")
                if q["type"] == "order": L.append("- Correct order: " + " → ".join(q["items"]))
                if q["type"] == "match": L += [f"- {a} → {b}" for a, b in q["pairs"]]
                if q.get("why"): L.append(f"- Why: {q['why']}")
                L.append("")
        if p["kind"] == "scenario":
            for nid, n in p["nodes"].items():
                L.append(f"**{nid}**: {n.get('say') or n.get('text') or ''}")
                for c in n.get("choices", []): L.append(f"- [{c.get('score', 0)}] {c['text']} → {c['next']} — {c.get('feedback', '')}")
                L.append("")
    if spec.get("sources"):
        L += ["## Sources", ""] + [f"- {s['title']}" + (f" ({s['date']})" if s.get('date') else "") + (f" — {s['url']}" if s.get('url') else "") for s in spec["sources"]]
    open(path, "w", encoding="utf-8").write("\n".join(L) + "\n")

def setup_fonts():
    """Previews only: stand in Liberation Sans (Arial metrics) for Helvetica, Arial and Segoe UI when they are not installed.
    The lesson itself always uses the real fonts on the learner's device."""
    try:
        fams = ("Helvetica", "Arial", "Helvetica Neue", "Segoe UI", "Segoe UI Variable Display", "Segoe UI Variable Text", "Segoe UI Semibold")
        want = []
        for fam in fams:
            r = subprocess.run(["fc-match", fam], capture_output=True, text=True).stdout
            if fam.split()[0].lower() not in r.lower() and "Liberation Sans" not in r: want.append(fam)
        if not want: return
        have = subprocess.run(["fc-match", "Liberation Sans"], capture_output=True, text=True).stdout
        fd = os.path.expanduser("~/.fonts"); cd = os.path.expanduser("~/.config/fontconfig"); os.makedirs(fd, exist_ok=True); os.makedirs(cd, exist_ok=True)
        if "Liberation Sans" not in have:
            src = glob.glob("/opt/libreoffice*/share/fonts/truetype/LiberationSans-*.ttf") + glob.glob("/usr/share/fonts/**/LiberationSans-*.ttf", recursive=True)
            if not src: return
            for f in src: shutil.copy(f, fd)
        alias = "".join(f'<alias binding="strong"><family>{n}</family><prefer><family>Liberation Sans</family></prefer></alias>' for n in fams)
        conf = os.path.join(cd, "content-designer-preview.conf")
        base = '<include ignore_missing="yes">/etc/fonts/fonts.conf</include>' if os.path.exists("/etc/fonts/fonts.conf") else ""
        open(conf, "w").write(f'<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig>{base}<dir>{fd}</dir>{alias}</fontconfig>')
        os.environ["FONTCONFIG_FILE"] = conf
        subprocess.run(["fc-cache", "-f"], capture_output=True)
    except Exception:
        pass

CHROME = (glob.glob("/opt/docgen-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell") or [""])[0]
def shot(page, h, png, w=1300, ht=900):
    for attempt in (1, 2):
        try:
            subprocess.run([CHROME, "--headless", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", f"--window-size={w},{ht}", "--virtual-time-budget=2500",
                            f"--screenshot={png}", "file://" + os.path.abspath(page) + "#" + h], capture_output=True, timeout=60)
            return True
        except subprocess.TimeoutExpired:
            continue
    warn(f"frame {os.path.basename(png)} timed out twice and was skipped")
    return False
def dump(url, budget=8000):
    for attempt in (1, 2):
        try:
            r = subprocess.run([CHROME, "--headless", "--no-sandbox", "--disable-gpu", "--allow-file-access-from-files", f"--virtual-time-budget={budget}", "--dump-dom", url], capture_output=True, text=True, timeout=150)
            return r.stdout
        except subprocess.TimeoutExpired:
            continue
    return ""

def frames(page, spec, d):
    os.makedirs(d, exist_ok=True)
    for f in glob.glob(os.path.join(d, "*.png")): os.remove(f)
    jobs = []
    for p in spec["parts"]:
        if p["kind"] in ("film", "walkthrough"):
            sc = p.get("scenes") if p["kind"] == "film" else p.get("watch")
            t = 0.0
            for i, s in enumerate(sc or []):
                for frac in ((0.45, 0.93) if s.get("dur", 0) > 3 else (0.6,)):
                    tt = round(t + s["dur"] * frac, 2); jobs.append((f"part={p['id']}&t={tt}", f"{p['id']}_{i+1:02d}_{tt:06.2f}"))
                t += s.get("dur", 0)
        if p["kind"] == "walkthrough":
            jobs += [(f"part={p['id']}&show=menu", f"{p['id']}_menu"), (f"part={p['id']}&show=try&step=0", f"{p['id']}_try0"),
                     (f"part={p['id']}&show=try&step=1&miss=2", f"{p['id']}_try1_hint"), (f"part={p['id']}&show=test&step={max(0, len(p['steps'])-1)}", f"{p['id']}_testlast")]
        if p["kind"] == "assessment":
            jobs += [(f"part={p['id']}&show=q&q={k}", f"{p['id']}_q{k}") for k in range(min(3, p.get('draw', 3)))]
            jobs += [(f"part={p['id']}&show=results&pass=0", f"{p['id']}_fail"), (f"part={p['id']}&show=results&pass=1", f"{p['id']}_pass"), (f"part={p['id']}&show=cert", f"{p['id']}_cert")]
        if p["kind"] == "scenario":
            jobs += [(f"part={p['id']}&show=1", f"{p['id']}_n0"), (f"part={p['id']}&show=1&path=0", f"{p['id']}_n1")]
    for h, name in jobs: shot(page, h, os.path.join(d, name + ".png"))
    return sheet(d)

def sheet(d):
    try:
        from PIL import Image, ImageDraw
    except Exception:
        return None
    pngs = sorted(glob.glob(os.path.join(d, "*.png")))
    pngs = [p for p in pngs if not os.path.basename(p).startswith("_sheet")]
    if not pngs: return None
    tw_, th_ = 520, 360; cols = 4; out = []
    for start in range(0, len(pngs), 16):
        batch = pngs[start:start + 16]; rows = math.ceil(len(batch) / cols)
        S_ = Image.new("RGB", (cols * tw_, rows * (th_ + 26)), "white"); D = ImageDraw.Draw(S_)
        for i, p in enumerate(batch):
            im = Image.open(p).convert("RGB"); im.thumbnail((tw_, th_))
            x, y = (i % cols) * tw_, (i // cols) * (th_ + 26)
            S_.paste(im, (x, y)); D.text((x + 6, y + th_ + 6), os.path.basename(p)[:-4], fill=(0, 0, 0))
        f = os.path.join(d, f"_sheet{start//16+1}.png"); S_.save(f); out.append(f)
    return out

def selftest(page):
    out = dump("file://" + os.path.abspath(page) + "#selftest", 12000)
    m = re.search(r'<pre id="selftest">(.*?)</pre>', out, re.S)
    if not m: err("self-test did not report (the page may have a script error)"); return None
    res = json.loads(html.unescape(m.group(1)))
    if not res.get("ok"): err("self-test failed: " + json.dumps(res)[:1500])
    for p in res.get("parts", []):
        if p.get("missingTarget"): err(f"walkthrough {p['id']}: targets not drawn on screen: {p['missingTarget']}")
        if p.get("bankCheck"): err(f"assessment {p['id']}: questions that cannot be answered correctly: {p['bankCheck']}")
        if p.get("brokenLinks"): err(f"scenario {p['id']}: broken links {p['brokenLinks']}")
        if p.get("unreachable"): warn(f"scenario {p['id']}: unreachable nodes {p['unreachable']}")
        if p.get("kind") == "scenario" and not p.get("reachesEnd"): err(f"scenario {p['id']}: the best path never reaches an end")
        for r in p.get("remediationTargets", []):
            if not r.endswith(":ok"): err(f"assessment {p['id']}: remediation target {r}")
    return res

MANIFEST12 = """<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="{ident}" version="1.0" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>
  <organizations default="ORG-1">
    <organization identifier="ORG-1">
      <title>{title}</title>
      <item identifier="ITEM-1" identifierref="RES-1" isvisible="true">
        <title>{title}</title>{mastery}
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="RES-1" type="webcontent" adlcp:scormtype="sco" href="index.html">
      <file href="index.html"/>
    </resource>
  </resources>
</manifest>
"""
MANIFEST2004 = """<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="{ident}" version="1" xmlns="http://www.imsglobal.org/xsd/imscp_v1p1" xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_v1p3" xmlns:adlseq="http://www.adlnet.org/xsd/adlseq_v1p3" xmlns:adlnav="http://www.adlnet.org/xsd/adlnav_v1p3" xmlns:imsss="http://www.imsglobal.org/xsd/imsss" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.imsglobal.org/xsd/imscp_v1p1 imscp_v1p1.xsd http://www.adlnet.org/xsd/adlcp_v1p3 adlcp_v1p3.xsd http://www.adlnet.org/xsd/adlseq_v1p3 adlseq_v1p3.xsd http://www.adlnet.org/xsd/adlnav_v1p3 adlnav_v1p3.xsd http://www.imsglobal.org/xsd/imsss imsss_v1p0.xsd">
  <metadata><schema>ADL SCORM</schema><schemaversion>2004 4th Edition</schemaversion></metadata>
  <organizations default="ORG-1">
    <organization identifier="ORG-1">
      <title>{title}</title>
      <item identifier="ITEM-1" identifierref="RES-1">
        <title>{title}</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="RES-1" type="webcontent" adlcp:scormType="sco" href="index.html">
      <file href="index.html"/>
    </resource>
  </resources>
</manifest>
"""
def scorm(page, spec, ver, out):
    ident = "CD-" + re.sub(r"[^A-Za-z0-9]", "-", spec.get("id", "lesson"))[:40] + "-" + str(spec.get("version", "1")).replace(".", "-")
    title = html.escape(spec["title"])
    a = next((p for p in spec["parts"] if p["kind"] == "assessment"), None)
    mastery = f"\n        <adlcp:masteryscore>{a.get('passMark', 80)}</adlcp:masteryscore>" if a else ""
    man = (MANIFEST12.format(ident=ident, title=title, mastery=mastery) if ver == "1.2" else MANIFEST2004.format(ident=ident, title=title))
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("imsmanifest.xml", man); z.write(page, "index.html")
    return out

HARNESS = """<!doctype html><html><body><pre id="log">waiting</pre><iframe id="f" src="lesson.html#autotest" style="width:1200px;height:800px"></iframe>
<script>const calls=[];const store={'cmi.core.lesson_status':'not attempted','cmi.core.student_name':'Patel, Asha','cmi.suspend_data':'','cmi.completion_status':'not attempted','cmi.learner_name':'Patel, Asha'};
function mk(n){return function(k,v){calls.push([n,k,v]);if(n.indexOf('Set')>=0){store[k]=v;return 'true';}if(n.indexOf('Get')>=0&&n!=='LMSGetLastError'&&n!=='GetLastError'){return store[k]||'';}return n.indexOf('Error')>=0?'0':'true';};}
window.API={LMSInitialize:mk('LMSInitialize'),LMSFinish:mk('LMSFinish'),LMSGetValue:mk('LMSGetValue'),LMSSetValue:mk('LMSSetValue'),LMSCommit:mk('LMSCommit'),LMSGetLastError:mk('LMSGetLastError'),LMSGetErrorString:mk('x'),LMSGetDiagnostic:mk('x')};
window.API_1484_11=__V2004__?{Initialize:mk('Initialize'),Terminate:mk('Terminate'),GetValue:mk('GetValue'),SetValue:mk('SetValue'),Commit:mk('Commit'),GetLastError:mk('GetLastError'),GetErrorString:mk('x'),GetDiagnostic:mk('x')}:undefined;
setTimeout(()=>{document.getElementById('log').textContent=JSON.stringify({calls:calls,store:store});},4000);</script></body></html>"""
def scorm_test(page, ver):
    d = tempfile.mkdtemp(); shutil.copy(page, os.path.join(d, "lesson.html"))
    open(os.path.join(d, "harness.html"), "w").write(HARNESS.replace("__V2004__", "true" if ver == "2004" else "false"))
    port = 8765 + (os.getpid() % 200)
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1"], cwd=d, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        import time; time.sleep(0.8)
        out = dump(f"http://127.0.0.1:{port}/harness.html", 9000)
    finally:
        srv.terminate()
    m = re.search(r'<pre id="log">(.*?)</pre>', out, re.S)
    if not m or m.group(1).strip() == "waiting": err(f"SCORM {ver} test: the lesson did not talk to the test LMS"); return None
    res = json.loads(html.unescape(m.group(1))); st = res["store"]; calls = res["calls"]
    if ver == "1.2":
        ok = st.get("cmi.core.lesson_status") == "passed" and st.get("cmi.core.score.raw") == "100" and any(c[0] == "LMSFinish" for c in calls)
        summary = {"status": st.get("cmi.core.lesson_status"), "score": st.get("cmi.core.score.raw"), "interactions": sum(1 for c in calls if c[0] == "LMSSetValue" and c[1].endswith(".result")), "finished": any(c[0] == "LMSFinish" for c in calls)}
    else:
        ok = st.get("cmi.success_status") == "passed" and st.get("cmi.completion_status") == "completed" and any(c[0] == "Terminate" for c in calls)
        summary = {"success": st.get("cmi.success_status"), "completion": st.get("cmi.completion_status"), "scaled": st.get("cmi.score.scaled"), "interactions": sum(1 for c in calls if c[0] == "SetValue" and c[1].endswith(".result")), "terminated": any(c[0] == "Terminate" for c in calls)}
        bad = [c for c in calls if c[0] == "SetValue" and c[1].endswith(".learner_response") and re.search(r"(?<!\[),(?!\])", str(c[2]))]
        if bad: ok = False; summary["badResponses"] = bad[:3]
    if not ok: err(f"SCORM {ver} test failed: {summary}")
    return summary

# ------------------------------------------------------------------ main
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("spec"); ap.add_argument("out")
    ap.add_argument("--brand"); ap.add_argument("--narration"); ap.add_argument("--sidecars")
    ap.add_argument("--scorm", choices=["1.2", "2004"]); ap.add_argument("--frames"); ap.add_argument("--check", action="store_true")
    ap.add_argument("--tts-script"); ap.add_argument("--script"); ap.add_argument("--quiet", action="store_true")
    ap.add_argument("--kbps", type=int, default=64, help="narration bit rate in kbps (AAC, mono)")
    if len(sys.argv) == 3 and sys.argv[1] == "--extract":
        page = open(sys.argv[2], encoding="utf-8").read()
        m = re.search(r'<script id="source" type="application/json">(.*?)</script>', page, re.S)
        if not m: print("no editable source in this page"); sys.exit(1)
        print(json.dumps(json.loads(m.group(1).replace("<\\/", "</")), ensure_ascii=False, indent=1)); return
    a = ap.parse_args()
    global KBPS; KBPS = max(24, min(128, a.kbps))
    spec = json.load(open(a.spec, encoding="utf-8"))
    source = copy.deepcopy(spec)
    if "parts" not in spec: spec["parts"] = [{"id": "film", "kind": "film", "title": spec.get("title"), "scenes": spec.pop("scenes", [])}]
    brand_path = a.brand or (os.path.join(HERE, f"brand-{spec['brand']}.json") if spec.get("brand") else None)
    theme = json.load(open(brand_path, encoding="utf-8")) if brand_path and os.path.exists(brand_path) else {}
    if spec.get("brand") and not theme: warn(f"brand file for '{spec['brand']}' not found; neutral look used")
    theme.update(spec.get("theme") or {}); spec["theme"] = theme
    spec.setdefault("date", datetime.date.today().isoformat())
    validate(spec)
    contrast_rows = check_theme(theme) if theme else []
    pron = spec.get("pronounce", {})
    # narration lines in order
    lines, li_map = Lines(), {}
    for p in spec["parts"]:
        if p["kind"] == "film":
            for si, sc in enumerate(p.get("scenes", [])):
                li_map[(p["id"], si)] = [lines.add(s, (p["id"], si)) for s in sentences(sc.get("say", ""))]
        if p["kind"] == "walkthrough":
            if p.get("watchIntro"): li_map[(p["id"], "intro")] = [lines.add(s, (p["id"], "intro")) for s in sentences(p["watchIntro"].get("say", ""))]
            for i, st in enumerate(p.get("steps", [])): li_map[(p["id"], i)] = [lines.add(s, (p["id"], i)) for s in sentences(st.get("say", ""))]
            if p.get("watchEnd"): li_map[(p["id"], "end")] = [lines.add(s, (p["id"], "end")) for s in sentences(p["watchEnd"].get("say", ""))]
    if a.tts_script:
        turns = [{"speaker": "host", "text": tts_text(l["text"], pron)} for l in lines.items]
        json.dump({"title": spec["title"], "voice": (spec.get("narration") or {}).get("voice", "en-GB-AdaMultilingualNeural"), "turns": turns,
                   "characters": sum(len(t["text"]) for t in turns)}, open(a.tts_script, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
        print(f"narration script: {len(turns)} lines, {sum(len(t['text']) for t in turns)} characters -> {a.tts_script}")
    segs = None
    if a.narration:
        tempo = float((spec.get("narration") or {}).get("tempo", 1.0))
        if abs(tempo - 1.0) > 0.001:
            slowed = os.path.join(tempfile.mkdtemp(), "narration-tempo.wav")
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", a.narration, "-af", f"atempo={tempo}", "-ac", "1", "-ar", "24000", slowed], check=True)
            a.narration = slowed
        segs = segments(a.narration, len(lines.items))
        if segs:
            for l, (s0, s1) in zip(lines.items, segs): l["seg"] = (s0, s1); l["dur"] = s1 - s0
    # timelines
    tmp = tempfile.mkdtemp(); sidecar_files = []
    for p in spec["parts"]:
        if p["kind"] == "film":
            sc, cues, place, total = build_film(p, lines, li_map); p["scenes"], p["cues"], p["total"] = sc, cues, round(total, 2)
        elif p["kind"] == "walkthrough":
            sc, cues, place, total = build_watch(p, lines, li_map); p["watch"], p["cues"], p["total"] = sc, cues, round(total, 2)
            p.pop("watchIntro", None); p.pop("watchEnd", None)
        else: continue
        for c in cues:
            d = c["end"] - c["start"]; r = len(c["text"]) / max(0.1, d)
            if r > 26: err(f"{p['id']}: caption at {c['start']:.1f}s reads at {r:.0f} characters a second (too fast): {c['text'][:50]}")
            elif r > 20: warn(f"{p['id']}: caption at {c['start']:.1f}s reads at {r:.0f} characters a second: {c['text'][:50]}")
        if segs and place:
            m4a = os.path.join(tmp, f"{p['id']}.m4a")
            mix(a.narration, [(lines.items[li]["seg"][0], lines.items[li]["seg"][1], st) for (li, st) in place], total, m4a)
            p["audio"] = {"src": "data:audio/mp4;base64," + base64.b64encode(open(m4a, "rb").read()).decode()}
            if a.sidecars:
                os.makedirs(a.sidecars, exist_ok=True)
                stem = os.path.splitext(os.path.basename(a.out))[0] + ("" if len([x for x in spec["parts"] if x["kind"] in ("film", "walkthrough")]) == 1 else f" - {p['id']}")
                shutil.copy(m4a, os.path.join(a.sidecars, stem + ".m4a")); sidecar_files.append(stem + ".m4a")
        if a.sidecars and cues and segs:
            os.makedirs(a.sidecars, exist_ok=True)
            stem = os.path.splitext(os.path.basename(a.out))[0] + ("" if len([x for x in spec["parts"] if x["kind"] in ("film", "walkthrough")]) == 1 else f" - {p['id']}")
            open(os.path.join(a.sidecars, stem + ".vtt"), "w", encoding="utf-8").write(vtt(cues))
            open(os.path.join(a.sidecars, stem + ".srt"), "w", encoding="utf-8").write(srt(cues)); sidecar_files += [stem + ".vtt", stem + ".srt"]
            pack = os.path.join(a.sidecars, stem + " - audio and subtitles.zip")
            with zipfile.ZipFile(pack, "w", zipfile.ZIP_DEFLATED) as zp:
                for ext in (".m4a", ".vtt", ".srt"):
                    f = os.path.join(a.sidecars, stem + ext)
                    if os.path.exists(f): zp.write(f, stem + ext)
            sidecar_files.append(os.path.basename(pack))
    if segs: spec.setdefault("narration", {})["synthetic"] = spec.get("narration", {}).get("synthetic", True)
    if a.script: storyboard(spec, a.script)
    if ERR:
        print("NOT BUILT:\n- " + "\n- ".join(ERR)); [print("warning:", w) for w in WARN]; sys.exit(1)
    kit = open(os.path.join(HERE, "engine.html"), encoding="utf-8").read()
    data = json.dumps(spec, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    page = (kit.replace("__TITLE__", html.escape(spec["title"])).replace("__LANG__", spec.get("lang", "en-GB"))
               .replace("__ENGINE_VERSION__", ENGINE_VERSION)
               .replace("__SOURCE__", json.dumps(source, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/"))
               .replace("__SPEC__", data))
    open(a.out, "w", encoding="utf-8").write(page)
    films = [(p["id"], p.get("total")) for p in spec["parts"] if p.get("total")]
    print(f"built {a.out} · {len(spec['parts'])} part(s) · " + ", ".join(f"{i} {int(t//60)}:{int(t%60):02d}" for i, t in films) + f" · {os.path.getsize(a.out)//1024} KB · narration {'on' if segs else 'off'}")
    if contrast_rows and not a.quiet:
        print("contrast: " + "; ".join(f"{n} {c}:1" for n, f, b, c, need in contrast_rows))
    if a.check or a.frames:
        setup_fonts()
        res = selftest(a.out)
        if res: print("self-test:", json.dumps(res["parts"]))
    if a.scorm:
        z = os.path.splitext(a.out)[0] + f" - SCORM {a.scorm}.zip"; scorm(a.out, spec, a.scorm, z)
        if a.check:
            r = scorm_test(a.out, a.scorm); print(f"SCORM {a.scorm} test:", r)
        print("package:", z)
    if a.frames:
        sh = frames(a.out, spec, a.frames); print("frames:", len(glob.glob(os.path.join(a.frames, "*.png"))), "sheets:", sh)
    if sidecar_files: print("sidecars:", sidecar_files)
    for w in WARN: print("warning:", w)
    for i in INFO: print("note:", i)
    if ERR:
        print("CHECKS FAILED:\n- " + "\n- ".join(ERR)); sys.exit(2)

if __name__ == "__main__":
    main()
