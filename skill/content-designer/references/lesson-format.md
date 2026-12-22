# Lesson format (lesson.json)

One JSON file describes a lesson. `build.py` turns it into one HTML page that lays itself out for a phone (portrait) or a laptop (landscape). Copy `example-phone.json` (phone-first, with a phone-app walkthrough) or `example-module.json` (laptop-first, with a desktop walkthrough and a scenario) and change it; never reuse their names, story or wording.

## Top level

| Field | Use |
|---|---|
| `id`, `version`, `title`, `kicker` | Identity. `version` is a whole number as text ("1", "2"); the filename carries it too. |
| `brand` | Brand file name: `"microsoft"` loads `brand-microsoft.json` (the default look); `"neutral"` is a plain look; your own `brand-<name>.json` loads with `"<name>"`. Omit for the neutral look. |
| `lang` | `"en-GB"` unless the audience reads another language. |
| `audience`, `objectives` | Who it is for; 2 to 4 objectives `{id, text}` in plain words ("The four drivers"). |
| `summary` | One or two sentences for the catalogue card: what the lesson helps people do, and its length. |
| `keyPoints` | 3 or 4 take-aways in full sentences (catalogue row and search). Defaults to the end scene's items. |
| `topics`, `owner`, `reviewDue` | Catalogue details: topics as a list of words, the content owner's role, and the review date (`"2027-06-30"`). |
| `sources` | Every source the facts came from: `{title, date, url}`. Shown in the transcript. For an attached file, give its title and the version or date as written in it, and leave `url` out. |
| `checks` | Points a subject expert must confirm: anything inferred, assumed or not in the sources. Printed at the top of the storyboard. |
| `credits` | One line in the footer: who made it, what it is based on, "Illustrative" or "Approved by …". |
| `settings` | `captions` (default true), `music` (default false), `navigation` ("free" or "linear"), `review` (true adds "Copy a review reference" to the settings menu for reviewers: on for drafts, off for the version learners get), `orientation` (`"auto"`, the default, turns portrait on narrow, tall screens; `"portrait"` or `"landscape"` fix it), `phoneFirst` (true for first-line workers: the catalogue row says "Phone first"). |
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

Transitions: `none`, `fade`, `rise` (fades in and rises gently; the Microsoft default), `slide`, `wipe`, `wipe-up`, `zoom` (crash zoom), `carousel`. Leave `transition` out to use the brand's default. Reduced-motion users always get a fade.

| kind | Fields |
|---|---|
| `title` | `kicker`, `heading`, `sub`, `headAt`, `subAt`. Brand colour, with the brand device. |
| `section` | `number` ("02"), `heading`, `sub`. |
| `statement` | `text` with `==focus==` words (a focus bar draws under them at `focusAt` [times]), `textAt`, `kicker`, `note`, `noteAt`, `size`. |
| `bullets` | `heading`, `kicker`, `items`: strings or `{text, sub, icon, at}`. |
| `cards` | `heading`, `cards`: `{icon, title, text, mark, at}` (2 to 6), `cols`, `colsPortrait` (default 1 for up to 4 cards, else 2), `focus`: `[{at, i}]` moves the highlight. |
| `steps` | `heading`, `steps`: `{mark, title, text, at}` (3 to 6), `lineAt`, `focus`: `[{at, i}]`. Good for acronyms and processes. |
| `compare` | `heading`, `left` and `right`: `{title, good, at, items: [{text, at}]}`. Do/avoid, before/after, myth/fact. |
| `stat` | `heading`, `kicker`, `value`, `prefix`, `suffix` (`"%"` draws a ring), `dp`, `label`, `source`, `countAt`. Only with a sourced number. |
| `quote` | `text`, `by`, `role`. Only real, approved quotes; otherwise a clearly invented persona. |
| `chat` | `heading`, `title` ("Call in progress"), `meta`, `channel` ("phone" or "chat"), `messages`: `{from: "customer"|"agent", name, text, at}` (at most 4). |
| `custom` | `svg`: an SVG fragment drawn on the 1600 × 900 canvas; `svgPortrait`: the same picture drawn for the 900 × 1600 portrait canvas (without it, the landscape drawing is scaled to fit, and the builder adds a note); `alt` (required). Animate any element with `data-in="s2"`, `data-anim="up|left|right|fade|pop|draw|count"`, `data-dur`, `data-out`, `data-count="47"` (+ `data-suffix`), `data-focus="s3"` (fill turns to the focus colour). Scripts and links are stripped. |
| `end` | `kicker`, `heading`, `items` (3 or 4 take-aways), `itemAt`. |

Icons (24 px line style): health, life, resilience, capability, chat, thank, explain, info, consent, ask, signpost, headset, phone, person, people, check, cross, alert, lock, doc, clock, search, flag, pound, money, wallet, home, bulb, list, arrow, mail, calendar, heart, star, quote, award, retry, gear, target, eye, ear, shield, play, pause, edit, save, tick, plus, book.

Layout limits: landscape is 1600 × 900 with a 120 margin, content between y 172 and 772, and the bottom kept for captions; portrait is 900 × 1600 with a 64 margin, content between y 240 and 1350. Every built-in scene has both layouts: cards stack, steps run down the screen, compare columns stack. Headings wrap and shrink to fit. The layout check in `--check` fails a build when text runs off the stage or overlaps in either orientation, and warns when text sits in the caption area or would be smaller than about 11 px on a 390 px wide phone.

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

On a portrait screen a desktop walkthrough keeps its layout: the camera follows each action automatically and Try and Test zoom to the current target.

### Phone-app walkthroughs: `"ui": {"device": "phone", ...}`

For tasks done in a phone app (most first-line work). The screen is drawn as a phone with a status bar (`time`, default "9:41"), an app bar and optional bottom navigation; in landscape the phone stands beside the step heading.

`ui`: `device: "phone"`, `app`, `accent`, `barColor`, `barInk`, `background`, `nav` [`{label, icon}`] (bottom navigation), `activeNav`, `start`, `views` {name: view}.

A view: `title`, `back` (true shows a back arrow), `actions` [`{id, icon}`] (app bar icons), `tabs` [labels], `activeTab`, `fab` `{id, text, icon}` (floating action button), `noFab`, `blocks`:

| block `type` | Fields |
|---|---|
| `heading`, `text` | `text` |
| `alert` | `tone` (info, warning, success, error), `text` |
| `card` | `id`, `icon`, `title`, `text`, `chip`, `chipTone` |
| `kv` | `title`, `rows` [[label, value]] |
| `list` | `id`, `title`, `items`: `{id, icon, title, sub, meta, chip, chipTone}` |
| `chips` | `id`, `items`: `{id, text, icon}` (choose one) |
| `form` | `id`, `fields`: `{id, label, kind: text|textarea|select|date|toggle|checkbox|photo, options, placeholder, value, required}` |
| `photo` | `id`, `title`, `text` (a photo placeholder; never a real photo of a person) |
| `progress` | `steps` [labels], `current` |
| `buttons` | `items`: `{id, text, style}` |
| `divider` | none |

Phone targets: `fab`, `back`, `nav:<label>`, `tab:<label>`, `action:<id>`, `chip:<id>`, `item:<id>`, `field:<id>`, `option:<fieldId>:<option>`, `button:<id>`, `block:<id>`. A `select` field opens a bottom sheet of its options; `then.toast` shows a message at the foot of the screen.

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
python3 build.py lesson.json "Title - module v1.html" --narration voice.mp3 --check --scorm 1.2 --package package --site-url "https://contoso.sharepoint.com/sites/Learning" --library-path "/Shared Documents/Learning content"   # publishing package
python3 build.py --player-kit app-kit                                            # content-designer-player.js for apps
python3 build.py lesson.json "Title - film v1.html" --narration voice.mp3 --sidecars side --frames frames --check --scorm 1.2 --script "Title - storyboard v1.md"
python3 build.py --extract "Published lesson.html" > lesson.json                  # edit a published lesson
```

`--kbps` sets the narration bit rate (64 by default; 40 keeps a narrated module near 1 MB). `NOT BUILT` or `CHECKS FAILED` lists what to fix. Warnings are worth reading. Subtitle files (.vtt, .srt), the .m4a and a zip of all three (`... - audio and subtitles.zip`, the one to publish) are written only for narrated builds. `--check` runs the page's self-test (every scene, every walkthrough step, every question answerable, remediation links, scenario paths, and the layout check in both orientations) and, with `--scorm`, a test LMS session. `--frames` writes laptop frames (1300 × 900) to the folder and phone frames (412 × 892) to its `phone` subfolder, with a contact sheet for each. `--package` writes the publishing package described in `publishing.md`.

Page address options (after `#`): `part=<id>` opens a part, `t=<seconds>` a moment, `orient=portrait|landscape` fixes the layout, `chrome=0` shows the stage alone (for posters), `selftest` runs the self-test.

## Brand files (`brand-<name>.json`)

Copy `brand-neutral.json` or `brand-microsoft.json`, rename it and change the values. Fields: `name`, `source` (where the look comes from), `font` and `fontHead` (CSS font stacks), `bold` (heading weight, 600 or 700), `radius` (corners in px), `stroke` (icon line width), `iconStyle` (`"round"` or square ends), `device` (`"underline"`: a short accent bar above the kicker; `"none"`), `transition` (the default between scenes), `backdrop` (the surface behind questions, walkthrough menus and scenarios: `"brand"`, `"light"` or `"accent"`), `surfaces` (`brand`, `light`, `accent`, each with `bg`, `ink`, `muted`, `focus`, `focusInk`, `line`, `card`, `cardInk`, and optional `bar` for card top bars, `mark` and `markInk` for step marks, `rule` for the line between steps, `bubble`, `bubbleInk` and `bubbleName` for the learner's own messages), `page`, `chrome` (`bg`, `ink`, `muted`, `line`, `edge`, `accent`, `accentInk`, `focusRing`, `focusGlow`), `panel` (`ink`, `muted`, `line`, `accent`, `accentInk`, `select`, `button`, `buttonInk`), `caption` (`bg`, `ink`), `ok`, `bad`, `logo` (`{"svg": ..., "position": "top"}` from an approved logo file only, or `null`), `voice` (`default`, `voice`, `rule`) and `rules`. The builder checks the contrast of every text pairing and stops when one fails.
