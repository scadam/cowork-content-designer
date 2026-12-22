# Content Designer lessons kit for code apps

This kit lets a **Power Apps code app**, or an app built with **Copilot Code** (or Cowork, or the `ms` CLI) that runs on **Copilot Managed Runtime (CMR)**, do three things with lessons made by the Content Designer skill:

1. **List** the published lessons from the SharePoint list "Learning catalogue" (newest version of each lesson only).
2. **Play** a lesson inside the app, using the Content Designer player module bundled into the app.
3. **Record** the result in the SharePoint list "Learning records" (one row per learner per attempt), with resume support.

It is a handful of TypeScript and React files with no dependencies beyond React. All SharePoint access goes through the SharePoint connector's generated services, so the platform applies sign-in, data loss prevention (DLP) and connector policies as usual.

## What is in the kit

| File | What it is |
|---|---|
| `content-designer-player.d.ts` | Types for `content-designer-player.js`: `mountLesson`, `LessonEvent`, `LessonRef`, plus the message types of the framed-page route. |
| `src/lessons/types.ts` | Catalogue item, learning record, learner and event types. Field names follow the two lists. |
| `src/lessons/learningData.ts` | The `LearningData` interface (`listLessons`, `getPlayerSpec`, `saveRecord`, `getMyRecords`, and optional `getPoster`, `getCurrentLearner`), a SharePoint implementation over generated services, and the wired `learningData` instance. Lines marked **ADAPT** are the only ones you change. |
| `src/lessons/LessonPlayer.tsx` | Mounts and unmounts the player, passes learner and resume state, and saves records. Fills its container; can fit a 9:16 or 16:9 box. |
| `src/lessons/LessonCatalogue.tsx` | Phone-first catalogue: cards with poster, title, format, minutes and a badge (Passed, Completed, In progress, Not passed yet). Opens a lesson full screen. |
| `copilot-code-prompt.md` | A prompt to paste into Copilot Code to add a "Learning" area to an existing app. |
| `typecheck/` | Optional: checks the kit's TypeScript on its own, against stand-ins for the generated services. Not copied into your app. |

You also need **`content-designer-player.js`**, the player module that comes with the Content Designer skill. The kit does not include a copy.

## Why a bundled module, not the lesson's HTML page

Each lesson also exists as a self-contained HTML page. A code app cannot run that page, because code apps enforce a Content Security Policy (CSP) by default. These are the relevant defaults (`<platform>` stands for values the platform needs):

| Directive | Power Apps code apps | Copilot Managed Runtime apps |
|---|---|---|
| `script-src` | `'self' <platform>` | `'self' <platform>` |
| `style-src` | `'self' 'unsafe-inline'` | `'self' 'unsafe-inline'` |
| `img-src` | `'self' data: <platform>` | `'self' data:` |
| `media-src` | `'self' data:` | `'self' data:` |
| `frame-src` | `'self'` | `'self'` |
| `connect-src` | `'none'` | `'self'` |
| `worker-src` | `'none'` | `'none'` |

What follows from that:

- **No inline scripts.** An `<iframe srcdoc>` holding the lesson HTML inherits the app's policy, so the page's inline script never runs. Framing the page from SharePoint is blocked by `frame-src 'self'`.
- **So the player is part of the app.** `content-designer-player.js` is bundled with your code (it loads from `'self'`) and draws into a shadow root on its host element, so its styles never leak into the app.
- **Files come through the connector.** Apps make no direct network calls to SharePoint (`connect-src`). The adapter reads `<lessonId>.player.json` with the connector's "Get file content using path" action, which the platform carries for the app.
- **Narration is fine.** The audio is a `data:` URI inside the player JSON, and `media-src` allows `data:`.
- **Posters are `data:` URLs.** `img-src` allows `data:` but not `blob:` or SharePoint URLs, so the adapter turns poster bytes into `data:image/png;base64,...`.
- **Don't loosen the policy.** CSP is set per environment by an administrator. Adding `'unsafe-inline'` to `script-src` would defeat it, and the kit does not need it.

## How it works

```
LessonCatalogue ──listLessons()──────► "Learning catalogue" (table data source, getAll)
       │        ──getMyRecords(email)─► "Learning records"   (table data source, getAll + filter)
       │        ──getPoster(item)─────► GetFileContentByPath ─► data: URL
       ▼
LessonPlayer ────getPlayerSpec(item)──► GetFileContentByPath(site, PlayerPath)  e.g. "/Shared Documents/Learning content/<id>/v1/<id>.player.json"
       │                                 └─ bytes, base64, { $content } or parsed JSON ─► spec object
       ├─ mountLesson(host, spec, { learner, resume, tracking: 'host', onEvent })
       └─ events ──saveRecord(record)──► "Learning records" (create, then update the same row)
```

## Set up a Power Apps code app

You need: an environment with code apps turned on, the Power Apps CLI (`npm install --global @microsoft/power-apps-cli`), a SharePoint connection, and users with a Power Apps Premium licence (or another option your admin has set up for code apps).

1. **Copy the files** into your app:
   - `src/lessons/*` to `src/lessons/`
   - `content-designer-player.d.ts` and `content-designer-player.js` to `src/lessons/` (next to each other)

2. **Find your connection and the exact list names.** Names are case-sensitive; copy them from the output.

   ```powershell
   pa connection list
   pa connection list-tables --connector shared_sharepointonline --connection-id <connection-id> --dataset "https://contoso.sharepoint.com/sites/Learning"
   ```

3. **Add the two lists as tabular data sources.** For SharePoint, `--dataset` is the site and `--table` is the list.

   ```powershell
   pa app add data-source --connector shared_sharepointonline --connection-id <connection-id> --dataset "https://contoso.sharepoint.com/sites/Learning" --table "<exact name of Learning catalogue>"
   pa app add data-source --connector shared_sharepointonline --connection-id <connection-id> --dataset "https://contoso.sharepoint.com/sites/Learning" --table "<exact name of Learning records>"
   ```

4. **Add the SharePoint connector's actions** (this is how the app reads files from the document library):

   ```powershell
   pa app add data-source --connector shared_sharepointonline --connection-id <connection-id> --as action
   ```

   The CLI checks DLP and connector policies. If "Get file content using path" (`GetFileContentByPath`) is blocked, it is left out of the generated service; ask your admin.

5. **Adapt `src/lessons/learningData.ts`** (search for `ADAPT`):
   - **ADAPT 1:** the three imports. Use the service names the CLI generated in `src/generated/services/`. For tables the name comes from the list name (for example `LearningcatalogueService` and `LearningrecordsService`); the actions service is usually `SharePointService`. Check, don't guess.
   - **ADAPT 2:** leave `getContext` from `@microsoft/power-apps/app` as it is for a code app.
   - **ADAPT 3:** set `SITE_URL`. The publisher writes site-relative paths that start with the library (`/Shared Documents/...` on a team site, `/Documents/...` on a personal OneDrive site), and those are used as they are. `LIBRARY_URL_SEGMENT` only matters for older rows whose paths start without a slash.

6. **Show the catalogue** on a page:

   ```tsx
   import { LessonCatalogue } from './lessons/LessonCatalogue';
   import { learningData } from './lessons/learningData';

   export function LearningPage() {
     return <LessonCatalogue data={learningData} />;
   }
   ```

7. **Run and publish:** `pa app run` and open the Local Play URL to test. Then `npm run build` and `pa app push`.

8. **Check SharePoint permissions** (see "Permissions follow SharePoint" below) and **index the LearnerEmail column** of "Learning records".

## Notes for Copilot Code and Copilot Managed Runtime apps

The same files work. What differs:

- **Generated code location.** CMR apps keep `generated/` at the app root, next to `src/`, so the imports in `learningData.ts` become `'../../generated/services/...'`.
- **Adding data sources.** Copilot Code and Cowork add data sources for you when you ask (the prompt in `copilot-code-prompt.md` does). With the `ms` CLI:

  ```bash
  ms app add data-source --connector shared_sharepointonline --as table --dataset "https://contoso.sharepoint.com/sites/Learning" --table "Learning catalogue"
  ms app add data-source --connector shared_sharepointonline --as table --dataset "https://contoso.sharepoint.com/sites/Learning" --table "Learning records"
  ms app add data-source --connector shared_sharepointonline --as action
  ms app add data-source --connector shared_office365users --as action
  ```

- **Who is signed in.** In CMR, `getUser()` returns the full name, object id and tenant id, but no email address. The commented block at the end of `learningData.ts` reads the email from Office 365 Users (`MyProfile_V2`). Import `getUser` from `@microsoft/cmr-apps/auth`; apps built in Cowork use the same SDK under the name `@microsoft/managed-apps`.
- **Shared connections.** If `ms app add data-source` records a shared connection in `ms.config.json`, declare least-privilege `allowedActions` before you deploy: `get` for "Learning catalogue", `get`, `post` and `patch` for "Learning records", and `GetFileContentByPath` for the SharePoint actions (plus `MyProfile_V2` for Office 365 Users).
- **Binary responses.** The CMR runtime returns `application/octet-stream` file content as a `Uint8Array`, even where the generated method says `string`. The adapter accepts bytes, base64 text, `{ $content }` envelopes and parsed JSON, so it works on both platforms.
- **Cost.** Each person who runs the app needs a Power Apps Premium licence or cover in a spending policy that includes Copilot Managed Runtime, which bills 0.1 Copilot Credits per API call (Microsoft Learn, "Manage licensing and Copilot Credits for apps on Copilot Managed Runtime", updated 4 December 2026). Each static file the app loads at launch is one call, and so is each connector read or write: opening a lesson reads its player file and a poster, and saving progress writes a row. Bundle `content-designer-player.js` into the app's main script so it adds no launch call. The adapter keeps the last 3 lesson files and the posters in memory for the session. Check the current rate on that page before you quote a cost.
- **Source rules in Cowork-built apps.** The kit uses no window messaging, no browser storage, no `innerHTML` and no key listeners. If the app's source check objects to code inside `content-designer-player.js` itself (it also contains the framed-page messaging), keep the module outside `src/` (for example in `vendor/`) and update its import in `LessonPlayer.tsx` and `types.ts`.

## What gets written to "Learning records"

| Column | Value |
|---|---|
| Title | Learner name |
| LearnerEmail | Learner email (must match what `getCurrentLearner` returns) |
| LessonId, Version | From the catalogue row |
| Status | `Started`, then `Completed`, `Passed` or `Failed` |
| Score | Final score, if the lesson is scored |
| Attempts | The attempt number from the last `scored` event, or 1 |
| Seconds | Time from the `completed` event |
| CompletedOn | ISO date and time of completion |
| Device | `Phone`, `Tablet` or `Desktop` (a best guess from the browser) |
| Answers | JSON, see below |

How rows are written:

- **Started:** on the learner's first activity in a lesson, one Started row is added (turn this off with `recordStarted={false}`).
- **Resume:** `state` events update that row's resume data, at most once every 4 seconds (`stateDebounceMs`), and again when the app goes to the background or the player closes.
- **Finish:** on `completed`, the Started row is updated to Completed, Passed or Failed. Each attempt therefore ends as **one row**. If there is no Started row, one completion row is added.
- **Next time:** the catalogue finds the learner's Started row for the current version, shows "Resume", and passes its resume data to the player.
- **Failures:** if a save fails, the player shows "Your progress has not been saved yet" with a **Try again** button.

The Answers column holds:

```json
{ "v": 1,
  "answers": [{ "question": "q1", "objective": "o1", "response": "a", "correct": true, "at": "2026-12-21T10:04:00.000Z" }],
  "resume": { "...": "the player's last state; Started rows only" } }
```

## Grounding Work IQ on the catalogue

Work IQ is the intelligence layer behind Microsoft 365 Copilot. It reasons over the content each person can already open, including SharePoint lists and files, mail, Teams and calendar. That makes the learning site good grounding:

- **"Learning catalogue"** rows carry Summary, KeyPoints, Topics, Audience, Minutes, Format, PublishedOn and ReviewDue.
- **Transcripts** are in the Transcript column and in `<lessonId>-transcript.txt` in each lesson folder.
- **"Learning records"** holds each learner's own results (and, with item-level permissions, only their own).

Where people can ask:

- **Microsoft 365 Copilot Chat:** for licensed users this works with no setup, as long as the site is searchable.
- **A declarative agent** (for example in Agent Builder) with the learning site as its knowledge source, and instructions such as "Answer from the Learning catalogue and lesson transcripts. Only recommend lessons with Status Published."
- **Inside a CMR app:** add the Work IQ Copilot MCP connector (`shared_a365copilotchatmcp`, action mode). Call it through the platform's helper: the Copilot Managed Runtime plugin's `/add-workiq` skill, or the Work IQ template in Cowork's app builder. Put the facts your app already has into the prompt.

About **"What training is due for me this week?"**: the two lists do not store a due date for each person. ReviewDue is the content owner's review date, not a learner deadline. Copilot can still combine the lessons for the person's audience, their own records, and any deadlines in their mail, Teams or calendar. For a firm answer:

- Add a due-date source, such as a "Learning assignments" list with LearnerEmail, LessonId and DueBy.
- Or, in the app, work out which current lessons the learner has not passed, and send that list in the prompt:

```text
You are a learning assistant. Use only the lessons listed below and my own Microsoft 365 content.
Lessons I have not passed yet (title, minutes, audience, published): <rows from listLessons + getMyRecords>
Task: Which of these are due for me this week? Look for deadlines in my email, Teams messages and calendar.
For each, give the title, the due date and where you found it. If nothing sets a deadline, say so.
Format: a short Markdown list, at most 5 items.
```

Work IQ answers are permission-aware: people only get answers from content they can open. In Copilot experiences this is included for Microsoft 365 Copilot licensed users. Calls from your own app are billed in Copilot Credits.

## Limits

- **File size.** Player files of 30 KB to 1.5 MB are fine. The whole file travels through the connector and sits in memory, so the adapter refuses files over 8 MB (`maxSpecBytes`) to protect phones. The SharePoint connector allows 600 calls per connection per minute.
- **Offline.** Not supported. The Power Apps mobile app needs a connection even for apps opened before, and the kit stores nothing on the device. It only keeps an in-memory copy of the last 3 lesson files and the posters while the app is open.
- **Permissions follow SharePoint.** People see only lessons and files they can open in SharePoint.
  - Learners need **Read** on the document library and "Learning catalogue", and **Add and Edit** on "Learning records".
  - On "Learning records", set **List settings > Advanced settings > Item-level permissions** to "Read items that were created by the user" and "Create items and edit items that were created by the user". The app's email filter is a convenience, not a security boundary.
  - L&D staff who report on everyone need a permission level that includes Override List Behaviors (such as Design or Full Control), or a separate reporting route.
- **Large lists.** Filtering "Learning records" by LearnerEmail needs that column **indexed** once the list nears the 5,000-item list view threshold.
- **Answers column.** A multiple lines of text column holds 63,999 characters, so the adapter keeps Answers under 60,000: it drops the resume data first, then the oldest answers. Use plain text (not rich text) for this column.
- **Choice columns** are written as `{ Value: "..." }`, the shape current generated models use. If an older generated model declares plain strings, refresh the data source. SharePoint silently drops plain-string Choice writes; the adapter checks the returned row and reports it.
- **Devices.** The catalogue opens lessons in a modal `<dialog>` with its own **Lessons** back button; Esc also closes it on a keyboard. In the Power Apps mobile app the device back gesture may close the whole app, so learners should use the in-app button. Code apps run in browsers and the Power Apps mobile app, but not in Power Apps for Windows.
- **The framed HTML route** (`HostInitMessage` and `PlayerMessage` in the `.d.ts`) is for other hosts, such as a web page outside the app platform. Code apps don't use it.

## Customise

- `createSharePointLearningData(services, options)` options:
  - `catalogueColumns` limits the columns read (for example, leave out Transcript); a wrong name fails the call.
  - `catalogueFilter`, for example `"Status eq 'Published'"`.
  - `pageSize`, `maxPages` and `maxSpecBytes`.
  - `choiceWrites: 'string'` for old generated models only.
- `LessonPlayer` props:
  - `frame`: `'fill'`, `'portrait'` (9:16) or `'landscape'` (16:9).
  - `orientation`, `startPart`, `stateDebounceMs`, `pauseWhenHidden`.
  - `tracking="none"` for previews.
  - Callbacks: `onEvent`, `onState`, `onRecordSaved`, `onError`.
- `LessonCatalogue` props:
  - `learner`: pass it if your app already knows who is signed in.
  - `heading`, `recordStarted`, `accentColor` (default `#0067B8`), `onRecordSaved`.

## Check the kit's TypeScript

`sh typecheck/run.sh` type-checks the kit twice: with the Power Apps code app template's settings (strict) and with the CMR template's settings. It uses stand-ins in `typecheck/stubs/` for the generated services and `@microsoft/power-apps`, with the same signatures as generated code. Point `NODE_MODULES` at any `node_modules` folder that has `typescript` and `@types/react`. In your own app, `npm run build` checks the real generated services.

## Troubleshooting

| You see | Check |
|---|---|
| "SharePoint could not find the list or file" | PlayerPath in the catalogue. The connector path looks like `/Shared Documents/Learning content/spills-shop-floor/v1/spills-shop-floor.player.json` (on a personal OneDrive site, `/Documents/...`). |
| "SharePoint refused the request" | The user's access to the site, list or library, and DLP or connector policies on `GetFileContentByPath`. |
| No badges | LearnerEmail in the records must match the email `getCurrentLearner` returns (UPN and mail can differ). |
| "...did not keep Status" | Refresh the "Learning records" data source, so Choice columns are written as `{ Value }`. |
| Posters missing | Poster files missing, or something tried a `blob:` or remote URL (blocked by `img-src`). |
| No sound at first | Browsers need a tap before audio plays. Use the player's play control. |
