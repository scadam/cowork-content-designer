# Lesson format (lesson.json)

One JSON file describes a lesson. `build.py` turns it into one HTML page. Copy `example-module.json` and change it; never reuse its names, story or wording.

## Top level

| Field | Use |
|---|---|
| `id`, `version`, `title`, `kicker` | Identity. `version` is a whole number as text ("1", "2"); the filename carries it too. |
| `brand` | Brand file name: `"microsoft"` loads `brand-microsoft.json` (the default look); `"neutral"` is a plain look; your own `brand-<name>.json` loads with `"<name>"`. Omit for the neutral look. |
| `lang` | `"en-GB"` unless the audience reads another language. |
| `audience`, `objectives` | Who it is for; 2 to 4 objectives `{id, text}` in plain words ("The four drivers"). |
| `sources` | Every source the facts came from: `{title, date, url}`. Shown in the transcript. For an attached file, give its title and the version or date as written in it, and leave `url` out. |
| `checks` | Points a subject expert must confirm: anything inferred, assumed or not in the sources. Printed at the top of the storyboard. |
| `credits` | One line in the footer: who made it, what it is based on, "Illustrative" or "Approved by …". |
| `settings` | `captions` (default true), `music` (default false), `navigation` ("free" or "linear"), `review` (true shows a "Copy ref" button for reviewers: on for drafts, off for the version that goes to the LMS). |
| `completion` | `{"require": ["film", "show"]}`: the parts that must be done before the lesson counts as complete. When there is an assessment, it must also be passed, whether or not it is listed. |
| `pronounce` | Words the voice should say differently: `{"FCA": "F C A", "TEXAS": "Texas"}`. Captions keep the written form. |
| `narration` | `{voice, synthetic, tempo}`. `tempo` 0.94 slows the voice 6% for learners (pitch unchanged). With narration off, leave `narration` and `pronounce` out; captions still come from `say`. |
| `certNote` | Small print on the certificate. |
| `parts` | The pieces of the lesson, in order (see below). One part = a single film, walkthrough, quiz or scenario page. |

## Timing

Write narration in `say` (a string; the builder splits it into sentences). Each sentence becomes one caption (split if over 84 characters) and one voice line. Times inside a scene can be numbers (seconds from the scene start) or anchors:

- `"s1"`, `"s2"` … the moment sentence 1, 2 … starts; `"s2.end"` when it ends; `"s3+0.4"`, `"s3-0.2"` offsets.
- `"end"`, `"end-1"` the end of the scene.

Leave `dur` out: the scene lasts as long as its narration plus a short tail. With no narration file the builder estimates speech at 14.5 characters a second, so a silent build has the same pacing. A scene lasts about 0.6 s + (characters of `say` ÷ 14.5) + 0.45 s between sentences + 0.9 s, so a 60-second film is about 700 characters of `say` across 5 scenes. Compare the length on the `built` line with the length asked for. Keep to one idea per scene and at most about 40 words on screen.

## Film parts: `{"id", "kind": "film", "title", "scenes": [...]}`

Every scene has `kind`, optional `id` (needed for remediation links), `say`, `transition` and `surface` ("brand" the brand colour, "light" white, "accent" a light tint). Title, section and end scenes default to brand; all others to light.

Transitions: `none`, `fade`, `rise` (fades in and rises gently; the Microsoft default), `wipe`, `wipe-up`, `zoom` (crash zoom), `carousel`. Leave `transition` out to use the brand's default. Reduced-motion users always get a fade.

| kind | Fields |
|---|---|
| `title` | `kicker`, `heading`, `sub`, `headAt`, `subAt`. Brand colour, with the brand device. |
| `section` | `number` ("02"), `heading`, `sub`. |
| `statement` | `text` with `==focus==` words (a focus bar draws under them at `focusAt` [times]), `textAt`, `kicker`, `note`, `noteAt`, `size`. |
| `bullets` | `heading`, `kicker`, `items`: strings or `{text, sub, icon, at}`. |
| `cards` | `heading`, `cards`: `{icon, title, text, mark, at}` (2 to 6), `cols`, `focus`: `[{at, i}]` moves the highlight. |
| `steps` | `heading`, `steps`: `{mark, title, text, at}` (3 to 6), `lineAt`, `focus`: `[{at, i}]`. Good for acronyms and processes. |
| `compare` | `heading`, `left` and `right`: `{title, good, at, items: [{text, at}]}`. Do/avoid, before/after, myth/fact. |
| `stat` | `heading`, `value`, `prefix`, `suffix`, `dp`, `label`, `source`, `countAt`. Only with a sourced number. |
| `quote` | `text`, `by`, `role`. Only real, approved quotes; otherwise a clearly invented persona. |
| `chat` | `heading`, `title` ("Call in progress"), `meta`, `channel` ("phone" or "chat"), `messages`: `{from: "customer"|"agent", name, text, at}` (at most 4). |
| `custom` | `svg`: an SVG fragment drawn on the 1600 × 900 canvas, `alt` (required). Animate any element with `data-in="s2"`, `data-anim="up|left|right|fade|pop|draw|count"`, `data-dur`, `data-out`, `data-count="47"` (+ `data-suffix`), `data-focus="s3"` (fill turns to the focus colour). Scripts and links are stripped. |
| `end` | `kicker`, `heading`, `items` (3 or 4 take-aways), `itemAt`. |

Icons (24 px line style): health, life, resilience, capability, chat, thank, explain, info, consent, ask, signpost, headset, phone, person, people, check, cross, alert, lock, doc, clock, search, flag, pound, money, wallet, home, bulb, list, arrow, mail, calendar, heart, star, quote, award, retry, gear, target, eye, ear, shield, play, pause, edit, save, tick, plus, book.

Layout limits: the stage is 1600 × 900; the bottom 150 is kept for captions. Headings wrap to 2 lines and shrink to fit; check the frames.

## Walkthrough parts: `{"kind": "walkthrough", "ui", "steps", "modes"}`

One description of the screens gives three experiences: Watch (a narrated film with cursor, typing, zoom and callouts), Try (the learner does each step with hints) and Test (no hints, scored).

`ui`: `app`, `window` (title bar), `accent` (the app's own colour, not the brand's), `search`, `nav` [labels], `activeNav`, `start` (first view), `views` {name: view}.

A view: `header`, `chips` [labels], `sub`, `tabs` [labels], `activeTab`, `columns` (1 or 2), `blocks`:

| block `type` | Fields |
|---|---|
| `kv` | `title`, `rows` [[label, value]], `perRow` (1 or 2) |
| `alert` | `tone` (info, warning, success, error), `text` |
| `notes` | `title`, `items` [[meta, text]] |
| `table` | `title`, `cols` [..], `rows` [[..]], `id` |
| `form` | `title`, `id`, `perRow`, `fields`: `{id, label, kind: text|textarea|select|checkbox|date, options, placeholder, value, required}` |
| `buttons` | `items`: `{id, text, style: "primary"}` |
| `text` | `text` |

Every block takes `col` (1 or 2) or `span: true`.

Targets: `tab:<label>`, `nav:<label>`, `field:<id>`, `button:<id>`, `block:<id>`, `row:<tableid>:<n>`.

Steps: `{id, say, prompt, target, action: click|type|select|check, value, accept: "any" (free text), min, alts [accepted answers], then: {view, toast, values}, note (callout in Watch), hint (Try), actAt, zoom: false}`.

Optional `watchIntro` and `watchEnd` scenes (title and end), `startState`, `passMark` (Test), `objective`, `intro`, `done`.

Draw only screens you have screenshots of, with their real labels, or label the system as illustrative. Never put real customer data on a screen.

## Assessment parts: `{"kind": "assessment"}`

`draw` (questions per attempt), `passMark` (%), `attempts` (3 unless the user says otherwise), `feedback` ("immediate"), `objectives` [{id, text}], `bank` [questions], `remediation` {objective: {part, scene, until, label}}, `intro`, `passText`, `exhausted` (what learners see once attempts run out).

When the user asks for "6 questions", that is `draw`; the bank holds at least twice as many. Say the pass mark as a count too: 80% of 6 questions is 5 correct.

Each attempt draws `draw` questions spread across the objectives, preferring ones not seen before, and shuffles options. Failing shows a score by objective, a "Review" button for each weak objective (plays the linked scenes, then returns) and "Try again" with fresh questions until attempts run out.

Questions (`id`, `objective`, `type`, `stem`, `why`):

| type | Fields |
|---|---|
| `single` | `options`: `{text, correct: true, why}`; exactly one correct |
| `multi` | `options` with one or more `correct`; all or nothing |
| `truefalse` | `answer`: true or false |
| `order` | `items` in the correct order (3 to 6) |
| `match` | `pairs` [[prompt, answer]] (3 to 6, answers distinct) |

## Scenario parts: `{"kind": "scenario"}`

`start`, `nodes` {id: node}, `customerName`, `agentName`, `callTitle`, `channel`, `maxScore`, `objective`.

A node: `say` (what the other person says), `prompt`, `choices`: `{text, score (0 to 2), next, verdict, feedback}`. An end node: `{end: true, title, text}`. Give every wrong turn a way back and feedback that names the better behaviour.

## Build

```
python3 build.py lesson.json "Title - film v1.html" --tts-script turns.json     # narration lines to voice
python3 build.py lesson.json "Title - film v1.html" --narration voice.mp3 --sidecars side --frames frames --check --scorm 1.2 --script "Title - storyboard v1.md"
python3 build.py --extract "Published lesson.html" > lesson.json                  # edit a published lesson
```

`--kbps` sets the narration bit rate (64 by default; 40 keeps a narrated module near 1 MB). `NOT BUILT` or `CHECKS FAILED` lists what to fix. Warnings are worth reading. Subtitle files (.vtt, .srt), the .m4a and a zip of all three (`... - audio and subtitles.zip`, the one to publish) are written only for narrated builds. `--check` runs the page's self-test (every scene, every walkthrough step, every question answerable, remediation links, scenario paths) and, with `--scorm`, a test LMS session.

## Brand files (`brand-<name>.json`)

Copy `brand-neutral.json` or `brand-microsoft.json`, rename it and change the values. Fields: `name`, `source` (where the look comes from), `font` and `fontHead` (CSS font stacks), `bold` (heading weight, 600 or 700), `radius` (corners in px), `stroke` (icon line width), `iconStyle` (`"round"` or square ends), `device` (`"underline"`: a short accent bar above the kicker; `"none"`), `transition` (the default between scenes), `backdrop` (the surface behind questions, walkthrough menus and scenarios: `"brand"`, `"light"` or `"accent"`), `surfaces` (`brand`, `light`, `accent`, each with `bg`, `ink`, `muted`, `focus`, `focusInk`, `line`, `card`, `cardInk`, and optional `bar` for card top bars, `mark` and `markInk` for step marks, `rule` for the line between steps, `bubble`, `bubbleInk` and `bubbleName` for the learner's own messages), `page`, `chrome` (`bg`, `ink`, `muted`, `line`, `edge`, `accent`, `accentInk`, `focusRing`, `focusGlow`), `panel` (`ink`, `muted`, `line`, `accent`, `accentInk`, `select`, `button`, `buttonInk`), `caption` (`bg`, `ink`), `ok`, `bad`, `logo` (`{"svg": ..., "position": "top"}` from an approved logo file only, or `null`), `voice` (`default`, `voice`, `rule`) and `rules`. The builder checks the contrast of every text pairing and stops when one fails.
