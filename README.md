<p align="center">
  <a href="https://scadam.github.io/cowork-content-designer/"><img src="docs/images/hero.jpg" width="100%" alt="Content designer, a Copilot Cowork skill: policies, procedures and screenshots into learning that plays on any screen, shown on a laptop and a phone"></a>
</p>

<p align="center">
  <a href="https://scadam.github.io/cowork-content-designer/"><strong>▶&nbsp;Try the live examples</strong></a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="https://github.com/scadam/cowork-content-designer/raw/main/download/content-designer-3.0.0.zip"><strong>⬇&nbsp;Download the skill</strong></a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="#install-it-in-copilot-cowork"><strong>Install&nbsp;it</strong></a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="#publish-to-sharepoint-and-play-lessons-in-your-own-app"><strong>SharePoint&nbsp;and&nbsp;apps</strong></a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="https://scadam.github.io/cowork-content-designer/guide/"><strong>Guide&nbsp;for&nbsp;L&amp;D&nbsp;teams</strong></a>
</p>

<p align="center">
  <img alt="Copilot Cowork skill" src="https://img.shields.io/badge/Copilot%20Cowork-skill-0067B8">
  <img alt="Version 3.0.0" src="https://img.shields.io/badge/version-3.0.0-242424">
  <img alt="Output: one page of HTML and SVG" src="https://img.shields.io/badge/output-HTML%20%2B%20SVG-107C10">
  <img alt="Phone-first" src="https://img.shields.io/badge/phone-first-0067B8">
  <img alt="SCORM 1.2 and 2004" src="https://img.shields.io/badge/SCORM-1.2%20%7C%202004-0067B8">
  <img alt="SharePoint and code apps" src="https://img.shields.io/badge/SharePoint-%2B%20code%20apps-0067B8">
  <img alt="Captions on by default" src="https://img.shields.io/badge/captions-on%20by%20default-616161">
  <img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-616161">
</p>

# Content designer for Copilot Cowork

**Content designer** is a skill for [Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/cowork-customize). A learning designer asks for a lesson in plain words and attaches the policy, the procedure, some screenshots or the transcript of a call with a subject expert. Cowork returns a finished, on-brand lesson, a storyboard for sign-off, a package for the LMS and, when asked, publishes it to a SharePoint learning catalogue that your own app can play from.

Every lesson is **one self-contained web page of HTML and SVG**: no MP4, no authoring tool, no plug-in. It lays itself out for the screen it is on: **portrait on a phone**, landscape on a laptop or tablet. It is drawn rather than filmed, so it stays sharp and small. And its editable source travels inside the page, so anyone on the team can ask Cowork to update it later.

### New in version 3

- **Phone-first lessons for first-line workers.** Every scene, walkthrough, quiz and scenario has a portrait layout, checked on a 390-pixel phone as well as a laptop. A new **phone-app walkthrough** shows a task in the app people use on shift.
- **A contemporary player.** Icon controls, a seek bar, a settings menu, full-screen sheets on phones, a score ring, gradient title scenes and softly shadowed cards, still in the Microsoft look.
- **Publish to SharePoint.** The skill can put a lesson in a document library and add a row to a **Learning catalogue** list, ready for an app.
- **Play lessons in your own app.** An [app kit](app-kit/) lets a **Copilot Code** app on Copilot Managed Runtime, or a Power Apps code app, list the published lessons, play them under the app's security policy and save results to a **Learning records** list.
- **A rewritten skill** with clear inputs, outputs, error handling and limits.

## See it in action

These are the real lessons, not recordings of them: open one and it plays in your browser. **Try them on your phone.** They are illustrative samples built from public sources, with invented people, apps and systems, and are not approved training.

<table>
<tr>
<td colspan="2" valign="top">
<a href="https://scadam.github.io/cowork-content-designer/examples/shop-floor-spills/module.html"><img src="docs/images/phone-trio.png" alt="Three phones showing the shop-floor lesson: a 29% statistic scene, the store app walkthrough at step 4 of 6, and the result screen, You passed, 80%"></a>
<h3>New: Spills on the shop floor</h3>
<b>Phone-first module</b> · narrated · SCORM 1.2 · published to SharePoint<br>
Made for store colleagues to do on their phones in about six minutes: a one-minute film (see it, secure it, sort it, report it), a walkthrough of reporting a spill in <b>StoreHub</b>, an invented store app (Watch, Try, Test), and 5 questions drawn from a bank of 12 (pass mark 80%). Built from HSE guidance. It is also published to a test SharePoint catalogue and plays inside a code-app test page.<br><br>
<a href="https://scadam.github.io/cowork-content-designer/examples/shop-floor-spills/module.html"><b>▶&nbsp;Open</b></a> · <a href="https://scadam.github.io/cowork-content-designer/examples/shop-floor-spills/module.html#part=show">Go to the store app walkthrough</a> · <a href="https://github.com/scadam/cowork-content-designer/raw/main/examples/shop-floor-spills/module-scorm-1.2.zip">SCORM package</a> · <a href="examples/shop-floor-spills/module-storyboard.md">Storyboard</a> · <a href="examples/shop-floor-spills/publishing-package/catalogue-row.json">Catalogue row</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://scadam.github.io/cowork-content-designer/examples/vulnerable-customers/module.html"><img src="docs/images/results-pass.png" alt="Knowledge check result in the module: You passed, 83%, with a score ring and a score for each topic"></a>
<h3>Supporting customers in vulnerable circumstances</h3>
<b>Module</b> · narrated · SCORM 1.2<br>
Four parts in one page: an explainer on the four drivers of vulnerability (1:38), a walkthrough for recording a support need (0:50), a practice call with Mr Hughes, and a knowledge check of 6 questions drawn from 14 (pass mark 80%, three attempts).<br><br>
<a href="https://scadam.github.io/cowork-content-designer/examples/vulnerable-customers/module.html"><b>▶&nbsp;Open</b></a> · <a href="https://scadam.github.io/cowork-content-designer/examples/vulnerable-customers/module.html#part=check">Go to the knowledge check</a> · <a href="https://github.com/scadam/cowork-content-designer/raw/main/examples/vulnerable-customers/module-scorm-1.2.zip">SCORM package</a> · <a href="examples/vulnerable-customers/module-storyboard.md">Storyboard</a>
</td>
<td width="50%" valign="top">
<a href="https://scadam.github.io/cowork-content-designer/examples/vulnerable-customers/explainer-film.html"><img src="docs/images/film-cards.png" alt="Explainer scene: Four drivers to listen for, with cards, a caption and the player controls"></a>
<h3>Spotting vulnerability: the four drivers</h3>
<b>Explainer film</b> · 1:39 · narrated<br>
Animated SVG scenes in the Microsoft look, with captions, a transcript and a synthetic narration you can switch off. The narration also comes as m4a audio with VTT and SRT subtitles, for other players.<br><br>
<a href="https://scadam.github.io/cowork-content-designer/examples/vulnerable-customers/explainer-film.html"><b>▶&nbsp;Open</b></a> · <a href="https://github.com/scadam/cowork-content-designer/raw/main/examples/vulnerable-customers/explainer-film-audio-and-subtitles.zip">Audio and subtitles</a> · <a href="examples/vulnerable-customers/source/explainer-film.json">Source</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://scadam.github.io/cowork-content-designer/examples/vulnerable-customers/walkthrough.html"><img src="docs/images/walkthrough-watch.png" alt="Walkthrough: the cursor works in a case system form"></a>
<h3>Record a support need</h3>
<b>Software walkthrough</b> · 6 steps · 0:50<br>
<b>Watch it</b> with narration, cursor, typing and zoom; <b>Try it</b> step by step with hints and a Show me button; then <b>Test yourself</b> without hints, scored. On a phone, the camera follows each action. All drawn from one description of the screens of an invented case system.<br><br>
<a href="https://scadam.github.io/cowork-content-designer/examples/vulnerable-customers/walkthrough.html"><b>▶&nbsp;Open</b></a> · <a href="https://github.com/scadam/cowork-content-designer/raw/main/examples/vulnerable-customers/walkthrough-audio-and-subtitles.zip">Audio and subtitles</a> · <a href="examples/vulnerable-customers/source/walkthrough.json">Source</a>
</td>
<td width="50%" valign="top">
<a href="https://scadam.github.io/cowork-content-designer/examples/clear-desk/module.html"><img src="docs/images/clear-desk.png" alt="Clear desk module scene: Paper, printing and passwords, with four cards"></a>
<h3>Clear desk and clear screen</h3>
<b>Module</b> · captions only · SCORM 1.2<br>
Written in one run by a fresh Cowork session with only the skill and a one-page policy (invented for the test): a 59-second film and a knowledge check of 6 questions drawn from 12, packaged for the LMS.<br><br>
<a href="https://scadam.github.io/cowork-content-designer/examples/clear-desk/module.html"><b>▶&nbsp;Open</b></a> · <a href="https://github.com/scadam/cowork-content-designer/raw/main/examples/clear-desk/module-scorm-1.2.zip">SCORM package</a> · <a href="examples/clear-desk/module-storyboard.md">Storyboard</a> · <a href="examples/clear-desk/source/clear-desk-standard-illustrative.md">The policy it was given</a>
</td>
</tr>
</table>

<p align="center">
<img src="docs/images/phone-preview.gif" width="300" alt="Stills from the shop-floor lesson on a phone: the title, the 29% statistic, the four steps, do and avoid, the store app walkthrough, a question and the result">
&nbsp;&nbsp;
<img src="docs/images/film-preview.gif" width="520" alt="Stills from the explainer on a laptop: the title, what vulnerability means, the four drivers, a call, the TEXAS steps, do and avoid, and the summary"><br>
<sub>Stills from the phone lesson and the explainer. The live pages animate every scene in time with the narration and captions.</sub>
</p>

### Things to try

- **Open one on your phone.** The layout turns portrait: big text, full-screen question sheets and a bottom sheet for the transcript. Turn the phone and it switches to landscape.
- **Try the store app.** In the shop-floor lesson, choose **Show me**, then **Try it**: tap your way through reporting a spill, with hints. **Test yourself** scores you.
- **Get one wrong.** In a knowledge check, pick a wrong answer and you'll see why. At the end there's a score for each topic: **Review** replays the scenes for a weak topic, and **Try again** draws fresh questions.
- **Practise the call.** In the module's call with Mr Hughes, every choice is scored and there's a way back from every wrong turn.
- **Keyboard.** <kbd>Space</kbd> or <kbd>K</kbd> play and pause, <kbd>←</kbd> <kbd>→</kbd> skip, <kbd>C</kbd> captions, <kbd>T</kbd> transcript, <kbd>M</kbd> voice, <kbd>F</kbd> full screen.
- **Less motion.** Switch it on in the settings menu, or turn on reduced motion on your device, and transitions become gentle fades.

<p align="center">
<img src="docs/images/walkthrough-try.png" width="49%" alt="Walkthrough in Try it mode with a hint and a Show me button">
<img src="docs/images/results-try-again.png" width="49%" alt="Knowledge check result: Not passed yet, with a Review button for the weak topic and Try again">
</p>

## Phone-first, for first-line workers

Store, warehouse, field, care and contact-centre colleagues learn in short gaps on shift, often on a phone and often without sound. Ask for a phone lesson, or name a frontline audience, and the skill:

- keeps it to **3 to 7 minutes and one task or rule**, with a short film, a walkthrough of at most 6 taps and 4 or 5 questions;
- shows the task **in the app people use on shift**, with a phone-app walkthrough drawn from your screenshots (or clearly labelled as illustrative);
- keeps **captions on**, with narration optional, and writes for a 6-inch screen;
- checks **every scene in both layouts** before you see it: text off the screen, overlapping or too small on a 390-pixel phone fails the build.

## Publish to SharePoint and play lessons in your own app

```mermaid
flowchart LR
  C["Copilot Cowork<br/>content designer skill"] -->|"publish (when asked)"| L["SharePoint document library<br/>Learning content/&lt;lesson&gt;/v1/"]
  C --> R["Learning catalogue list<br/>one row per lesson version"]
  A["Your app<br/>Copilot Code on Copilot Managed Runtime,<br/>or a Power Apps code app"] -->|"SharePoint connector"| R
  A -->|"Get file content using path"| L
  A -->|"results"| S["Learning records list<br/>one row per attempt"]
```

1. **Publish.** Ask Cowork to publish a finished lesson to your learning site. It creates the two lists if they are missing, puts the lesson's files in `Learning content/<lesson>/v<version>/` (player file, page, posters, captions, transcript, storyboard, SCORM, manifest) and adds a **Learning catalogue** row marked *In review*, or *Published* when you say it's approved. It never overwrites a version. The steps are in [publishing.md](skill/content-designer/references/publishing.md).
2. **Connect your app.** Give Copilot Code the [app kit](app-kit/) and the [prompt](app-kit/copilot-code-prompt.md). The app lists the Published lessons (newest version of each), plays them with `content-designer-player.js` bundled into the app, and writes each learner's result to **Learning records**.
3. **Learn anywhere.** Learners open the lesson in the app on their phone. The lesson reports `ready`, `progress`, `answered`, `scored`, `completed` and `state` events, so the app can save results and resume where they stopped.

<p align="center"><img src="docs/images/app-in-host.png" width="760" alt="The shop-floor lesson inside a host app on a phone: the film with its play button, the store app walkthrough menu, and the knowledge check introduction"></p>

**Why the app doesn't just show the page.** Code apps run under a content security policy: scripts only from the app itself, no direct network calls and no framing of other sites. So the page's own script can't run in a frame. Instead the same player ships as an ES module that the app bundles, and the lesson's `.player.json` comes through the SharePoint connector.

**What has been tested** (December 2026):

- The player module mounts in a shadow root on a test page with a code-app-style policy (`script-src 'self'`, `connect-src 'none'`). It passes the lesson's full self-test on a 390 × 844 phone and a 1280 × 800 laptop with **no policy violations**, sends every event, and `destroy()` removes it cleanly.
- The shop-floor lesson was published to a SharePoint test site: 11 files and a catalogue row, read back byte for byte. The file read back from SharePoint plays in the test page.
- The kit's data layer, run against that catalogue row and those files, lists only Published rows, reads the player file by its site-relative path and turns the poster into a `data:` URL. Its TypeScript checks cleanly against the Power Apps code app and Copilot Managed Runtime template settings.
- **Not yet tested:** a real Copilot Code app against a live site (the generated service names need confirming), and iOS Safari inside the Power Apps mobile app.

## What it makes

| Format | Use it when | What learners get |
|---|---|---|
| **Explainer film** | People need to understand a rule, a concept or why something matters | 60 to 120 seconds of animated, on-brand scenes with captions, a transcript and optional narration; the narration also comes as m4a with VTT and SRT subtitles |
| **Software walkthrough** | People need to do a task in a desktop system | **Watch it** (narrated, with cursor, typing and zoom), **Try it** (step by step, with hints) and **Test yourself** (no hints, scored), all from one description of the screens |
| **Phone-app walkthrough** | The task is done in a phone app, as most first-line work is | The same Watch, Try and Test, on a drawn phone with app bar, lists, forms, chips, bottom sheets and bottom navigation |
| **Knowledge check** | You need evidence that people know it | Questions drawn from a bank across your objectives, feedback on every answer, a pass mark, a score for each topic, review of weak topics, fresh questions on each retry, then a certificate |
| **Conversation practice** | The skill is judgement in a conversation | A branching conversation with scored choices, feedback on each one and a way back from every wrong turn |
| **Module** | A whole topic, tracked | Any mix of the above in one page, packaged for the LMS (SCORM 1.2 or 2004): completion, score, pass or fail and every answer |
| **Storyboard** | Sign-off before anything is built | The script, on-screen text, questions with answers and feedback, the scenario tree and the sources, with what the subject expert must check at the top |
| **Publishing package** | Lessons should appear in an app | The files and catalogue row for SharePoint, with posters for phone and laptop, captions, a transcript and a manifest |

Question types: single choice, multiple choice, true or false, put in order, and match.

## Why one web page, not a video

- **Plays anywhere.** Any current browser, on a phone, tablet or laptop, online or offline from a download, or inside your own app. Nothing to install and no player licence.
- **Sharp and small.** Scenes are drawn in SVG, so text stays crisp on a phone or a projector. The four-part narrated module above is about 0.96 MB; the captioned clear desk module is about 205 KB.
- **Interactive and tracked.** It is software, not footage, so learners try, answer, branch and get scored, and the LMS or your app gets the results.
- **Easy to change.** The lesson's source is inside the page. Attach any page to Cowork, say what changed, and get the next version with a list of changes.
- **Accessible by design.** Captions on by default, a transcript, full keyboard use, visible focus, reduced motion and no drag and drop. Every build checks text contrast, caption speed and layout in both orientations.

## How L&D teams use it

| Role | Asks Cowork | Gets back |
|---|---|---|
| Learning consultant | *"Here's the request from the business and the new policy. Who needs to do what differently, and what should we build?"* | A brief: the performance goal, audience, 2 to 4 objectives, the format, the mistakes people make today, and what the subject expert must confirm |
| Learning designer | *"Storyboard a 15-minute module for team leaders from these sources. Sign-off first."* | A storyboard with the script, scenes, a question bank with feedback and the scenario tree |
| Frontline learning lead | *"Make a five-minute phone lesson for store colleagues on reporting a spill in our store app. Here are the screenshots."* | A phone-first lesson with a phone-app walkthrough, checked on a phone screen |
| Content developer | *"Build it in our brand, captions on, and package it for the LMS."* | The lesson page, subtitles, optional narration, the SCORM package and the results of its checks |
| Subject expert | Reviews the storyboard or the page, using **Copy a review reference** in the player's settings menu to point at a moment | The next version, with a list of what changed |
| Learning technologist | *"Publish the approved version to our learning site."* | The files in the library and a Published row in the Learning catalogue |
| App maker | Gives Copilot Code the app kit and the prompt | A Learning area in the team's app that lists, plays and records lessons |
| L&D lead | *"Here are last month's results. Which questions do people miss, and what should we change?"* | A fix list, then updated lessons as new versions |

## Install it in Copilot Cowork

**You need** Copilot Cowork, which needs a Microsoft 365 Copilot licence; Cowork use is billed in Copilot Credits. Cowork is off by default: your Microsoft 365 admin turns it on for people through a spending policy.

1. **Download** [content-designer-3.0.0.zip](https://github.com/scadam/cowork-content-designer/raw/main/download/content-designer-3.0.0.zip). It holds `SKILL.md` and a `references` folder with the player, the builder, two brand profiles, the publishing guide and the app kit. A skill runs as instructions to the AI, so read it first: it's all [here in plain text](skill/content-designer/).
2. In **Cowork**, select **Plugins** in the left menu, then **Add › Upload**, and choose the zip. Cowork checks the file and saves the skill to your OneDrive.
3. **Start a new conversation** and ask for a lesson (below). Cowork uses the skill when a request fits, or you can choose it.

> [!TIP]
> You can also attach the zip to a Cowork conversation and say *"Add this as a personal skill"*. To update from version 2, upload the new zip: when a skill with the same name exists, Cowork keeps both and numbers the new one, so delete the old one. See [Customize Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/cowork-customize) on Microsoft Learn.

## Ask for a lesson

Attach or name your sources, then ask in plain words. For example:

```text
Make a five-minute phone lesson for store colleagues on what to do when they find a spill. Use these screenshots of our store app.
Make a 90-second explainer on our clear desk standard for new starters. Captions on.
Turn this procedure and these screenshots into a walkthrough with Watch, Try and Test.
Build a knowledge check from this policy: 8 questions from a bank, pass mark 80%, three attempts, SCORM 1.2.
Make a branching call where an adviser notices that a customer may be in financial difficulty.
Create a 15-minute module on supporting vulnerable customers. Storyboard it first for sign-off.
Publish the approved lesson to https://contoso.sharepoint.com/sites/Learning.
The policy has changed (attached). Update this module and list what changed.
```

**In each run, Cowork:**

1. Works out the format, the audience, the device and the goal, asking at most one question.
2. Reads every source in full: policies, procedures, slides, screenshots, or the transcript of a call with a subject expert.
3. Writes a short design brief: the performance goal, 2 to 4 objectives, key messages, common mistakes, the assessment plan, and anything a subject expert must confirm.
4. Writes the lesson, with every scene, step and question tied to an objective and every fact to a source.
5. Adds narration, when you want it.
6. Builds the page and checks it: pictures of every scene on a laptop and a phone, text contrast, caption speed, layout in both orientations, every question answerable, the scenario playable to the end, and an LMS session when it's tracked.
7. Saves the files to your Cowork output folder and tells you what the subject expert must check.
8. Publishes to SharePoint only when you ask, to the site you name. It never sends, shares, notifies learners or uploads to an LMS.

**What you get:**

| File | What it's for |
|---|---|
| `<Title> - module v1.html` | The lesson. Open it in a browser, or put it on your LMS or web host |
| `<Title> - module v1 - SCORM 1.2.zip` | Upload to the LMS for tracking |
| `<Title> - storyboard v1.md` | Sign-off: script, on-screen text, questions, answers, feedback and sources, with what the subject expert must check at the top |
| `<Title> - film v1 - audio and subtitles.zip` | When narrated: the m4a audio with VTT and SRT subtitles, for other players |
| `Learning content/<lesson>/v1/` and a catalogue row | When you ask to publish: everything an app needs |

## How it works

```mermaid
flowchart LR
  S["Your sources<br/>policy · procedure · screenshots<br/>expert call transcript"] --> C["Copilot Cowork<br/>with the content designer skill"]
  C --> B["Brief and storyboard<br/>for sign-off"]
  C --> L["lesson.json<br/>scenes · steps · questions · sources"]
  L --> E["build.py and engine.html"]
  E --> P["One web page<br/>portrait and landscape,<br/>captions, transcript, narration"]
  E --> Z["SCORM 1.2 or 2004<br/>package for the LMS"]
  E --> K["Publishing package<br/>for SharePoint and apps"]
  E --> M["content-designer-player.js<br/>for code apps"]
  E --> T["Checks: frames on phone and laptop,<br/>layout, contrast, caption speed,<br/>self-test, LMS session"]
```

Cowork does the learning design and writes the lesson as structured data: scenes, walkthrough steps, scenario choices and questions, each tied to an objective and a source. A small builder (`build.py`, Python 3) pours that into the player (`engine.html`, one file of HTML, SVG, CSS and JavaScript) with the brand profile, captions and optional narration. The finished page loads nothing from the internet.

## Make it yours

**Brand profiles** live in the skill's `references` folder:

- **`microsoft`** (the default) follows the look of Microsoft's own web pages and publications: Segoe UI with semibold headings, Microsoft blue `#0067B8` with one subtle tonal gradient for title scenes, white teaching scenes with Fluent 2 neutrals and softly shadowed cards, line icons with round ends, a short accent bar above each kicker, and scenes that rise gently into place. It never draws the Microsoft logo or the four-colour symbol.
- **`neutral`** is a plain look for any organisation. Ask for the neutral brand.
- **Your own.** Copy `brand-neutral.json` to `brand-yourname.json` and change the colours, fonts, corners, transition and logo (every field is in [lesson-format.md](skill/content-designer/references/lesson-format.md)), zip the skill again with `SKILL.md` at the top level, and upload it. Then ask for your brand by name. Every build checks text contrast on every surface.

**Tracking.** SCORM 1.2 is the default when you mention an LMS; ask for SCORM 2004 if your LMS prefers it. The package reports completion, score, pass or fail, every answer, a bookmark and the session time. In an app, the app records results in the Learning records list. Without either, progress stays in the learner's browser. Test each package in your LMS's test area before it goes live: the samples were tested against a simulated LMS.

**Hosting.** A lesson is one file that works offline. SharePoint and OneDrive download HTML files rather than playing them, so share lessons through the LMS, an approved web host (like the GitHub Pages site for these examples), a download, or your own app through the SharePoint catalogue.

## Where it can reduce spend

Cash savings come only where external spend falls. Time saved is better measured as speed and quality: days from a policy change to updated learning, first-time pass rates and learner ratings.

| Spend today | Published list price | What changes with the skill |
|---|---|---|
| Agency animation | About £2,500 to £8,000 or more per finished minute of custom 2D animation (Media Village, UK pricing guide, December 2025) | Everyday explainers, walkthroughs and quizzes are made in-house from your own sources |
| Changes to finished videos | Re-edits £100 per video minute, captions £100 per minute, a second-language version from £350 per minute plus translation (Doodle Video, UK price list 2026, before VAT) | A change is a request in Cowork; captions and a transcript come with every lesson |
| Authoring-tool seats | Articulate 360: US$1,749 per seat a year on the Teams plan, US$1,449 on Personal (Articulate pricing, read 1 December 2026) | Everyday pieces no longer need an authoring seat; keep seats where specialist work needs them |
| Copilot Cowork | A Microsoft 365 Copilot licence, plus Copilot Credits at US$0.01 each at the pay-as-you-go list price (as at November 2026) | Measure the credits each lesson uses in a pilot, rather than estimating |
| Running lessons in an app | A Power Apps Premium licence, or Copilot Credits at 0.1 credits per API call through a spending policy that includes Copilot Managed Runtime (Microsoft Learn, updated 4 December 2026) | Each launch file, lesson file, poster and saved result is one call; check the current rate before quoting a cost |

Prices are list prices published by the named sources on the dates shown, in the currencies shown. Agreements, discounts, region and currency change what you pay. The [guide](https://scadam.github.io/cowork-content-designer/guide/) sets out a fair four-week pilot: three real briefs, both routes, the same acceptance tests.

**What stays with specialists:** filmed people and places; character animation, 3D and photoreal video; professional voice-over where your brand requires it; pixel-identical screen recordings (walkthroughs are redrawn from screenshots, which keeps them sharp and easy to update); bespoke simulations beyond the walkthrough and conversation patterns; and the LMS itself.

## Guardrails

- **People stay in charge.** Cowork drafts and builds; designers and subject experts approve. The skill publishes to SharePoint only when asked, marks new lessons *In review* unless you say they are approved, and never sends, shares, schedules or notifies anyone.
- **Accuracy.** Lessons are built only from the sources you give it. Anything inferred is listed for the subject expert, and the sources appear in the storyboard and the transcript.
- **Privacy.** Invented people and records only; no customer data in scenarios, screens or questions. Learner records are each person's own results, never a ranking.
- **Accessibility.** Designed to meet WCAG 2.2 AA. Include lessons in your usual accessibility review before wide release.
- **AI disclosure.** Synthetic narration is disclosed in each lesson's footer.
- **Versions.** Every change is a new version, with the editable source inside every page.

## For developers: build without Cowork

The builder needs only Python 3 (Pillow, if present, makes smaller posters):

```bash
cd skill/content-designer/references
python3 build.py ../../../examples/clear-desk/source/lesson.json clear-desk.html              # a lesson page
python3 build.py ../../../examples/clear-desk/source/lesson.json clear-desk.html --scorm 1.2  # plus a SCORM 1.2 package
python3 build.py ../../../examples/shop-floor-spills/source/lesson.json spills.html --package package \
  --site-url "https://contoso.sharepoint.com/sites/Learning" --library-path "/Shared Documents/Learning content"
python3 build.py --player-kit app                                                              # content-designer-player.js
python3 build.py --extract ../../../examples/clear-desk/module.html > lesson.json             # the source back out of any page
```

Narration (`--narration voice.mp3`, with `--kbps` for the bit rate) needs ffmpeg. The checks (`--check`, `--frames`) drive a headless Chromium and are set up for Cowork's sandbox. Add `#orient=portrait` to any lesson's address to see the phone layout on a laptop. The lesson format and brand file fields are in [lesson-format.md](skill/content-designer/references/lesson-format.md), and the design rules in [learning-design.md](skill/content-designer/references/learning-design.md).

## What's in this repository

```text
download/content-designer-3.0.0.zip   the skill, ready to upload to Cowork (2.0.0 is kept alongside)
skill/content-designer/               the same skill, unzipped, to read
  SKILL.md                            what Cowork follows in each run
  references/engine.html              the player: films, walkthroughs, quizzes, scenarios, SCORM, app mode
  references/build.py                 the builder and checker
  references/brand-*.json             the microsoft and neutral brand profiles
  references/*.md                     lesson format, learning design, publishing and app integration
  references/app-kit/                 the app kit files the skill hands to app makers
app-kit/                              the kit for code apps: player module, React components, prompt, type check
examples/shop-floor-spills/           the phone-first lesson, its publishing package and its sources
examples/vulnerable-customers/        module, explainer, walkthrough, SCORM package, storyboard, sources
examples/clear-desk/                  a module written in one run from a one-page policy
guide/                                how an L&D team can use it, with a four-week pilot
index.html                            the examples site
site/                                 fonts, styles and pictures of the examples site and the guide
```

## Notices

- **Licence:** [MIT](LICENSE).
- **A personal sample, not an official Microsoft product.** Shared by Scott Adams (Microsoft) to show what Copilot Cowork can do. No warranty or support. Use it under your organisation's own policies.
- **Samples are illustrative** and not approved training. They are built from public sources, in our own words: HSE guidance on slips and trips, the FCA's guidance FG21/1 on the fair treatment of vulnerable customers, and the TEXAS drill (Money Advice Trust and the Royal College of Psychiatrists). Sam, Store 214, the StoreHub app, Mr Hughes, the CaseView system and the clear desk standard are invented.
- **Trademarks.** This project may contain trademarks or logos for projects, products, or services. Authorized use of Microsoft trademarks or logos is subject to and must follow [Microsoft's Trademark & Brand Guidelines](https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks/usage/general). Use of Microsoft trademarks or logos in modified versions of this project must not cause confusion or imply Microsoft sponsorship. Any use of third-party trademarks or logos is subject to those third parties' policies.
- **Narration** in the samples is a synthetic voice, disclosed in each page's footer.
