# Publishing a lesson to a SharePoint learning catalogue

Publish only when the user asks, and only to the site they name (or confirm). Publishing puts the lesson's files in a
document library and adds one row to the "Learning catalogue" list. Apps list the rows with Status "Published" and play
the lesson from its `.player.json`; people can also download the page or the SCORM zip from the folder.

## Where things go

| What | Where |
|---|---|
| Lesson files | `<library>/Learning content/<lessonId>/v<version>/` in the site's document library |
| One row per lesson version | List "Learning catalogue" on the same site |
| Learner results, written by the app | List "Learning records" on the same site |

The library is "Documents". Its address segment is `Shared Documents` on a team or communication site and `Documents`
on a personal (OneDrive) site, so the library path is `/Shared Documents/Learning content` or
`/Documents/Learning content`. Paths in the catalogue are site-relative and start with the library, for example
`/Shared Documents/Learning content/spills-shop-floor/v1/spills-shop-floor.player.json`. That is the form the
SharePoint connector's "Get file content using path" action takes.

## 1. Build the package
Add these options to the build command from SKILL.md step 7:

```
--package working/cd/<slug>/package --site-url "https://contoso.sharepoint.com/sites/Learning" --library-path "/Shared Documents/Learning content"
```

The package folder holds:

| File | What it is |
|---|---|
| `<id>.html` | The lesson page (for download, review and the LMS) |
| `<id>.player.json` | The compiled lesson, narration included. Apps play this file |
| `<id>.source.json` | The editable lesson source |
| `poster-landscape.jpg`, `poster-portrait.jpg` | Cover pictures for catalogue cards |
| `<id>.vtt` or `<id>-<part>.vtt` | Captions |
| `<id>-transcript.txt` | The full transcript, with sources |
| `<id>-storyboard.md` | The storyboard (when `--script` was given) |
| `<id>-scorm-1.2.zip` | The SCORM package (when `--scorm` was given) |
| `manifest.json` | Everything about the lesson in one file (schema `content-designer/lesson@1`) |
| `catalogue-row.json` | The catalogue row, keyed by column name. Not uploaded |

## 2. Check the site and the lists
1. Resolve the site with GetSite (host name and path) or SearchSites, and note its URL and id.
2. ListLists on the site. If "Learning catalogue" and "Learning records" both exist, use them as they are: never
   rename them or change their columns.
3. If one is missing, create it with CreateLists using exactly the schema below. If CreateLists fails, stop and say so.

## 3. Create the folder
1. ListSiteDrives and take the drive of the "Documents" library (GetDefaultDrive on a personal site).
2. CreateFolder `Learning content` at the root, then `<lessonId>` inside it, then `v<version>` inside that. Each call
   returns the folder id for the next; an existing folder is reused.
3. GetDriveChildren on the `v<version>` folder. If it already holds files, stop: a published version is never
   overwritten. Raise `version`, rebuild and publish the new version.

## 4. Upload the files
Upload every file in the package folder except `catalogue-row.json` with UploadFileContent: `source_workspace_path` is
the file's workspace path (for example `working/cd/<slug>/package/poster-portrait.jpg`), `file_name` its name,
`drive_id` and `parent_id` the version folder. Use one tool script for all of them. If one fails, stop and go to
step 7.

## 5. Add the catalogue row
CreateListItems on "Learning catalogue" with the fields in `catalogue-row.json`, plus:
- `Status`: "In review", unless the user says the lesson is approved for learners, then "Published".
- `PublishedOn`: the current UTC date and time, only when Status is "Published".
- `FolderUrl`: already in the row when `--site-url` was given. If the write refuses it, send the row again without it.

Keep values as they are in `catalogue-row.json`: choices (`Format`, `Orientation`) match the list's choices, dates are
ISO 8601 in UTC, and long text is already under 4,000 characters (the transcript points to the file when cut).

## 6. Read it back
- GetDriveChildren on the version folder: every package file is there, with the same sizes.
- ListListItems on "Learning catalogue": the new row, its id, LessonId, Version and Status.
- When the app is ready, open it and check the lesson appears (Published rows only).

## 7. Report
Give the folder link, the row id and its status, what the app needs to show it (Status "Published"), and anything that
did not land. Never share links or tell learners; the user decides who gets access.

## Later changes
- **Approve:** UpdateListItem on the row: Status "Published" and PublishedOn now. Do this only when the user says so.
- **Retire:** UpdateListItem: Status "Retired". Never delete rows or files.
- **New version:** publish to a new `v<version>` folder with a new row. Apps show the newest Published version.

## List schemas (CreateLists)

```json
[
 {"name": "Learning catalogue",
  "description": "Lessons published by the content designer skill, one row per lesson version. Files live in Documents/Learning content/<LessonId>/v<Version>/. Apps show only rows with Status = Published, newest Version per LessonId. Paths are site-relative.",
  "columns": [
   {"name": "LessonId", "type": "text"}, {"name": "Version", "type": "text"},
   {"name": "Status", "type": "choice", "choices": ["Draft", "In review", "Published", "Retired"]},
   {"name": "Format", "type": "choice", "choices": ["Film", "Walkthrough", "Knowledge check", "Scenario", "Module"]},
   {"name": "Summary", "type": "multiline text"}, {"name": "Audience", "type": "text"}, {"name": "Topics", "type": "text"},
   {"name": "Minutes", "type": "number"}, {"name": "Questions", "type": "number"}, {"name": "PassMark", "type": "number"},
   {"name": "Orientation", "type": "choice", "choices": ["Any", "Phone first", "Landscape"]},
   {"name": "Narrated", "type": "boolean"}, {"name": "Language", "type": "text"},
   {"name": "PlayerPath", "type": "text"}, {"name": "LessonPath", "type": "text"},
   {"name": "PosterPath", "type": "text"}, {"name": "PosterPortraitPath", "type": "text"},
   {"name": "FolderUrl", "type": "url"}, {"name": "KeyPoints", "type": "multiline text"},
   {"name": "Transcript", "type": "multiline text"}, {"name": "Sources", "type": "multiline text"},
   {"name": "Owner", "type": "text"}, {"name": "ReviewDue", "type": "date/time"}, {"name": "PublishedOn", "type": "date/time"}],
  "default_view": {"name": "All lessons", "fields": ["Title", "LessonId", "Version", "Status", "Format", "Minutes", "Orientation", "Narrated", "ReviewDue", "PublishedOn"]}},
 {"name": "Learning records",
  "description": "One row per learner attempt at a lesson from the Learning catalogue, written by the app that plays the lesson.",
  "columns": [
   {"name": "LearnerEmail", "type": "text"}, {"name": "LessonId", "type": "text"}, {"name": "Version", "type": "text"},
   {"name": "Status", "type": "choice", "choices": ["Started", "Completed", "Passed", "Failed"]},
   {"name": "Score", "type": "number"}, {"name": "Attempts", "type": "number"}, {"name": "Seconds", "type": "number"},
   {"name": "CompletedOn", "type": "date/time"}, {"name": "Device", "type": "choice", "choices": ["Phone", "Tablet", "Desktop"]},
   {"name": "Answers", "type": "multiline text"}],
  "default_view": {"name": "All records", "fields": ["Title", "LearnerEmail", "LessonId", "Version", "Status", "Score", "Attempts", "CompletedOn", "Device"]}}
]
```

## Permissions and policies
- People see only what they can open in SharePoint. Learners need Read on the library and "Learning catalogue", and
  Add and Edit on "Learning records". Suggest item-level permissions on "Learning records" (read and edit only their
  own items) and an index on LearnerEmail; the site owner sets these.
- If a sensitivity label or data loss prevention policy blocks an upload or a read, report it in plain words. Never
  try to remove a label or work round a policy.
- SharePoint downloads `.html` files rather than playing them. That is expected: apps use `.player.json`, and the LMS
  uses the SCORM zip.
