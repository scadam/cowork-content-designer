# Examples

Open these in a browser: they are the lessons themselves. Live versions run on the [examples site](https://scadam.github.io/cowork-content-designer/).

| Example | What it is | Files |
|---|---|---|
| [Supporting customers in vulnerable circumstances](https://scadam.github.io/cowork-content-designer/examples/vulnerable-customers/module.html) | Module: explainer (1:38), walkthrough (0:50), practice call, knowledge check (6 from 14, pass mark 80%). Narrated | [Page](vulnerable-customers/module.html) · [SCORM 1.2](https://github.com/scadam/cowork-content-designer/raw/main/examples/vulnerable-customers/module-scorm-1.2.zip) · [Storyboard](vulnerable-customers/module-storyboard.md) · [Source](vulnerable-customers/source/module.json) |
| [Spotting vulnerability: the four drivers](https://scadam.github.io/cowork-content-designer/examples/vulnerable-customers/explainer-film.html) | Explainer film, 1:39, narrated | [Page](vulnerable-customers/explainer-film.html) · [Audio and subtitles](https://github.com/scadam/cowork-content-designer/raw/main/examples/vulnerable-customers/explainer-film-audio-and-subtitles.zip) · [Source](vulnerable-customers/source/explainer-film.json) |
| [Record a support need](https://scadam.github.io/cowork-content-designer/examples/vulnerable-customers/walkthrough.html) | Software walkthrough, 6 steps: Watch, Try, Test | [Page](vulnerable-customers/walkthrough.html) · [Audio and subtitles](https://github.com/scadam/cowork-content-designer/raw/main/examples/vulnerable-customers/walkthrough-audio-and-subtitles.zip) · [Source](vulnerable-customers/source/walkthrough.json) |
| [Clear desk and clear screen](https://scadam.github.io/cowork-content-designer/examples/clear-desk/module.html) | Module written in one run from a one-page policy: film (0:59) and knowledge check (6 from 12). Captions only | [Page](clear-desk/module.html) · [SCORM 1.2](https://github.com/scadam/cowork-content-designer/raw/main/examples/clear-desk/module-scorm-1.2.zip) · [Storyboard](clear-desk/module-storyboard.md) · [Policy](clear-desk/source/clear-desk-standard-illustrative.md) · [Brief](clear-desk/source/brief.md) · [Source](clear-desk/source/lesson.json) |

Each `source` file is the lesson exactly as Cowork wrote it. The same source is inside every page; get it back with `python3 build.py --extract page.html > lesson.json`.

All examples are version 2, in the Microsoft look. They are illustrative and are not approved training. Mr Hughes, the CaseView system and the clear desk standard are invented; the vulnerability content is built from the FCA's guidance FG21/1 and the TEXAS drill, in our own words.
