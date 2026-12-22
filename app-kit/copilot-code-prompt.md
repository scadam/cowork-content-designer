# Prompt: add a "Learning" area with Copilot Code

Use this in a Copilot Code **Cloud** session on the app you want to extend (publishing to Copilot Managed Runtime needs a Cloud session). Before you paste:

- Make the kit available to the session: attach its files, or commit the kit folder to the repository the session works on.
- Make `content-designer-player.js` (from the Content Designer skill) available in the same way.
- Replace `<SITE_URL>` with your learning site, for example `https://contoso.sharepoint.com/sites/Learning`.

Everything below the line is the prompt.

---

Add a "Learning" area to this app. Learners see the lessons published on our SharePoint learning site, play them inside the app, and their results are saved back to SharePoint. Use the integration kit I've provided (the `kit` folder: `README.md`, `content-designer-player.d.ts` and `src/lessons/`), plus the player module `content-designer-player.js`. Read `kit/README.md` first and follow it; don't redesign the kit.

**SharePoint site:** `<SITE_URL>`

- List **"Learning catalogue"**: one row per lesson version. Show only rows with Status = Published, newest Version per LessonId. PlayerPath holds the site-relative path of each lesson's player JSON, starting with the library, for example `/Shared Documents/Learning content/spills-shop-floor/v1/spills-shop-floor.player.json` (on a personal OneDrive site the library is `/Documents`).
- List **"Learning records"**: one row per learner per attempt (Title, LearnerEmail, LessonId, Version, Status, Score, Attempts, Seconds, CompletedOn, Device, Answers).
- Document library **"Documents"** holds the lesson files under `Learning content/<LessonId>/v<Version>/`.

Steps:

1. **Copy the kit.** Put `kit/src/lessons/*` into `src/lessons/`. Put `content-designer-player.js` and `kit/content-designer-player.d.ts` next to each other in `src/lessons/`. Don't add an npm package for the player; it is a plain ES module with no dependencies.

2. **Connect the data** with the platform's data-source tooling (for example `ms app add data-source`), never with hand-written HTTP calls:
   - SharePoint (`shared_sharepointonline`), **table** mode: list "Learning catalogue" on `<SITE_URL>`.
   - SharePoint, **table** mode: list "Learning records" on `<SITE_URL>`.
   - SharePoint, **action** mode. The kit needs "Get file content using path" (`GetFileContentByPath`).
   - Office 365 Users (`shared_office365users`), **action** mode. The kit needs `MyProfile_V2` to read the signed-in learner's email.

   If a connection is shared, declare least-privilege `allowedActions` in `ms.config.json`: `get` for "Learning catalogue"; `get`, `post` and `patch` for "Learning records"; `GetFileContentByPath` for SharePoint actions; `MyProfile_V2` for Office 365 Users. Tell me if a policy blocks any of these.

3. **Wire `src/lessons/learningData.ts`.** Change only the lines marked `ADAPT`:
   - Point the three service imports at the services that were actually generated. Look in `generated/services/` for the exact names; `generated/` sits at the app root, so the paths start `../../generated/services/`.
   - Set `SITE_URL` to `<SITE_URL>`.
   - Replace the `getContext` import and `getCurrentLearner()` with the Copilot Managed Runtime version in the comment at the end of the file (`getUser()` plus Office 365 Users `MyProfile_V2`). Import `getUser` from the SDK package this app already uses: `@microsoft/cmr-apps/auth`, or `@microsoft/managed-apps/auth` if that is how the app names it.

4. **Add the page.** Create a "Learning" page that renders `<LessonCatalogue data={learningData} />`, and add it to the app's navigation with the label "Learning". Keep the app's existing look for the page shell; leave the kit's own styling alone.

5. **Keep these rules:**
   - Never put lesson HTML in an `iframe` or `srcdoc`. Never load SharePoint URLs directly into `img`, `audio`, `iframe` or `fetch`.
   - Don't use `blob:` URLs. Images must be `data:` URLs, which the adapter already makes.
   - Don't change the Content Security Policy.
   - Don't store learner data in `localStorage`, `sessionStorage` or IndexedDB.
   - Don't use `dangerouslySetInnerHTML`.
   - Keep LessonPlayer's recording behaviour: one Started row on first activity, debounced resume saves, and the same row updated to Completed, Passed or Failed at the end.

6. **Verify, then stop.** Run the type check and build (for example `npm run build`) and fix any errors in my wiring, not in `generated/`. Then show me a preview. Don't publish or share the app until I confirm.

How I'll check it:

- The Learning page lists only Published lessons, one card per lesson (newest version), each with poster, title, format and minutes.
- Opening a lesson plays it full screen. On a phone it fills the screen, and the "Lessons" button returns to the list.
- Starting a lesson adds one Started row in "Learning records" with my email. Leaving part-way and reopening shows "Resume" and continues where I stopped.
- Finishing updates that same row to Completed, Passed or Failed, with Score, Attempts, Seconds and CompletedOn. The card badge then updates.
- A lesson the signed-in user can't open in SharePoint shows a clear message, not a blank screen.
