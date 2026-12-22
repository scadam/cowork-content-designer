# Showing published lessons in an app

A Copilot Code app on Copilot Managed Runtime, or a Power Apps code app, can list the lessons published to a SharePoint
learning catalogue, play them inside the app and save each learner's result. The skill supplies three things; the app
maker (or Copilot Code) builds the app.

| Piece | Where it comes from |
|---|---|
| `content-designer-player.js`: the same player as the lesson pages, as an ES module with no dependencies | `python3 "$K/build.py" --player-kit <folder>` |
| The kit: `content-designer-player.d.ts`, `types.ts`, `learningData.ts`, `LessonPlayer.tsx`, `LessonCatalogue.tsx`, which all go in the app's `src/lessons/` | `$K/app-kit/` |
| The Copilot Code prompt | The end of this file |

## How it works

```
LessonCatalogue --listLessons()------> "Learning catalogue" (table data source; Published rows, newest version)
       |         --getMyRecords()-----> "Learning records"   (table data source; the learner's own rows)
       |         --getPoster()--------> Get file content using path -> data: URL
       v
LessonPlayer ----getPlayerSpec()------> Get file content using path ("<PlayerPath>") -> lesson object
       |-- mountLesson(host, spec, { learner, resume, tracking: 'host', onEvent })
       '-- events --saveRecord()------> "Learning records" (one row per attempt: Started, then the result)
```

## Why a bundled module and not the lesson page
Code apps run under a content security policy. The defaults that matter: `script-src 'self'`, `img-src 'self' data:`,
`media-src 'self' data:`, `frame-src 'self'` and `connect-src 'none'` (Power Apps) or `'self'` (Managed Runtime). So:
- An iframe or `srcdoc` copy of the lesson page cannot run its inline script, and SharePoint pages cannot be framed.
- The player is bundled with the app's own code and draws into a shadow root, so its styles and the app's never mix.
- Files come through the SharePoint connector, never by direct network calls.
- Narration is a `data:` URI inside the player JSON, and posters become `data:` URLs, which the policy allows.
- Never loosen the policy (for example `'unsafe-inline'` in `script-src`); the kit does not need it.

Tested: under that policy the player mounts, passes its full self-test on a 390 × 844 phone and a 1280 × 800 laptop
with no policy violations, sends every event below, and `destroy()` removes it cleanly.

## Player module
```ts
import { mountLesson } from './content-designer-player.js';
const lesson = mountLesson(hostElement, spec, {
  learner: { id: 'sam@contoso.com', name: 'Sam' },  // shown on the certificate
  resume,                     // the last `state` payload saved for this learner and lesson version
  tracking: 'host',           // the app records results; 'none' for previews
  orientation: 'auto',        // 'portrait' | 'landscape' | 'auto' (portrait on narrow, tall screens)
  startPart: 'check',         // optional: the part to open first
  onEvent: (e) => { /* save */ },
});
lesson.play(); lesson.pause(); lesson.goPart('show'); lesson.destroy();
```

| Event | Fields | What the app does |
|---|---|---|
| `ready` | `lesson {id, version, title}` | Nothing, or hide a spinner |
| `progress` | `part`, `percent` | Optional progress bar |
| `answered` | `question`, `objective`, `response`, `correct` | Add to the Answers column |
| `scored` | `score`, `passed`, `final`, `attempt` | Keep the attempt number |
| `completed` | `status` (`completed`, `passed`, `failed`), `score`, `seconds` | Update the attempt's row |
| `state` | `state` | Save it (debounced) to resume later |

`completed` fires when the parts in the lesson's `completion.require` are done and any assessment is passed, or when
the last attempt fails.

## Copilot Code (Copilot Managed Runtime)
1. Give the session the kit and the player module: attach them, or commit them to the app's repository.
2. Paste the prompt at the end of this file with the site URL filled in.
3. Check the preview against the list under "Before go-live", then publish the app yourself.

## Power Apps code apps
1. Copy every file in `app-kit/` and `content-designer-player.js` into `src/lessons/`.
2. Add the data sources:
   ```
   pa app add data-source --connector shared_sharepointonline --connection-id <id> --dataset "<site URL>" --table "Learning catalogue"
   pa app add data-source --connector shared_sharepointonline --connection-id <id> --dataset "<site URL>" --table "Learning records"
   pa app add data-source --connector shared_sharepointonline --connection-id <id> --as action
   ```
3. In `src/lessons/learningData.ts`, change only the lines marked ADAPT: the generated service names, the sign-in
   import, and `SITE_URL`.
4. Render `<LessonCatalogue data={learningData} />` on a page, then `pa app run` to test and `pa app push` to publish.

For Managed Runtime apps the generated code sits at the app root, so imports start `../../generated/services/`, and the
learner's email comes from Office 365 Users `MyProfile_V2` (the commented block at the end of `learningData.ts`).

## What the app writes to "Learning records"
| Column | Value |
|---|---|
| Title | The learner's name |
| LearnerEmail | The learner's email, as the app reads it at sign-in |
| LessonId, Version | From the catalogue row |
| Status | Started, then Completed, Passed or Failed |
| Score, Attempts, Seconds, CompletedOn | From the `scored` and `completed` events |
| Device | Phone, Tablet or Desktop (a best guess from the screen) |
| Answers | JSON: `{"v":1,"answers":[{question, objective, response, correct, at}],"resume":{...}}` |

One row per attempt: a Started row on first activity, resume data saved at most every 4 seconds, and the same row
updated with the result.

## Before go-live
- The page lists only Published lessons, one card per lesson, with poster, title, format and minutes.
- A lesson plays full screen on a phone, and the Lessons button returns to the list.
- Starting a lesson adds one Started row; leaving and coming back shows Resume; finishing updates the same row.
- Learners have Read on the library and the catalogue, and Add and Edit on the records list (item-level permissions:
  their own items only). LearnerEmail is indexed.
- A lesson the learner cannot open shows a clear message, not a blank screen.

## Limits
- Lessons in an app need a connection; nothing is stored on the device. The downloaded page works offline.
- Player files up to about 1.5 MB load well on phones; the kit refuses files over 8 MB.
- Running the app needs a Power Apps Premium licence or a spending policy that includes Copilot Managed Runtime, which
  bills 0.1 Copilot Credits per API call (Microsoft Learn, "Manage licensing and Copilot Credits for apps on Copilot
  Managed Runtime", updated 4 December 2026). Each file the app loads at launch, each lesson file or poster read and
  each record write is one call, so bundle the player into the app's main script. Check the current rate before
  quoting a cost, and never present time saved as money.
- Not yet tested on a real tenant: the generated service names, iOS Safari inside the Power Apps mobile app, and the
  Managed Runtime policy (assumed to match the published code app defaults).

## The Copilot Code prompt
Replace `<SITE_URL>`, and on a personal (OneDrive) site change `/Shared Documents` to `/Documents`.

---

Add a "Learning" area to this app. Learners see the lessons published on our SharePoint learning site, play them
inside the app, and their results are saved back to SharePoint. Use the integration kit I've provided
(the files in `app-kit/` and `content-designer-player.js`). Follow it; don't redesign it.

SharePoint site: `<SITE_URL>`
- List "Learning catalogue": one row per lesson version. Show only rows with Status = Published, newest Version per
  LessonId. PlayerPath holds the site-relative path of each lesson's player file, for example
  `/Shared Documents/Learning content/spills-shop-floor/v1/spills-shop-floor.player.json`; PosterPortraitPath and
  PosterPath hold the posters.
- List "Learning records": one row per learner per attempt (Title, LearnerEmail, LessonId, Version, Status, Score,
  Attempts, Seconds, CompletedOn, Device, Answers).

Steps:
1. Put every file from `app-kit/` and `content-designer-player.js` in `src/lessons/`. Don't add an npm package for the
   player; it is a plain ES module.
2. Connect the data with the platform's data-source tooling, never hand-written HTTP calls: SharePoint in table mode
   for both lists on `<SITE_URL>`; SharePoint in action mode (the kit needs "Get file content using path"); Office 365
   Users in action mode (`MyProfile_V2`, for the learner's email). With a shared connection, allow only: get on the
   catalogue; get, post and patch on the records; GetFileContentByPath; MyProfile_V2.
3. In `src/lessons/learningData.ts`, change only the lines marked ADAPT: the generated service imports (check the
   names in `generated/services/`), `SITE_URL`, and the sign-in code (use the Managed Runtime version in the comment
   at the end of the file).
4. Add a "Learning" page that renders `<LessonCatalogue data={learningData} />` and add it to the navigation. Keep the
   app's look for the page shell and leave the kit's styling alone.
5. Rules: never put lesson HTML in an iframe or srcdoc; never load SharePoint URLs into img, audio, iframe or fetch;
   no blob: URLs; don't change the content security policy; don't store learner data in browser storage; don't use
   dangerouslySetInnerHTML.
6. Build, fix any errors in my wiring (not in generated code), show me a preview, and don't publish or share the app
   until I confirm.
