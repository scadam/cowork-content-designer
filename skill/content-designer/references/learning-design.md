# Learning design rules

These rules turn a request into learning that changes what people do. They apply to every lesson the content designer builds.

## 1. Start from performance, not content

- Ask: what should people do differently, and what makes it hard today? Content that does not serve that goes into a reference document, not the lesson.
- Write 2 to 4 objectives in plain words a learner would recognise ("Record a support need with consent"), each something people can be seen to do.
- Every scene, step and question maps to one objective. If it maps to none, cut it.

## 2. Choose the format

| The need | Build |
|---|---|
| Understand a concept, a rule or why something matters | Explainer film (60 to 120 seconds per idea) |
| Do a task in a system | Walkthrough: Watch, Try, Test (at most 8 steps per task) |
| Judgement in a conversation or a case | Branching scenario (3 or 4 decisions, every wrong turn recoverable) |
| Evidence that people know it (compliance, sign-off) | Knowledge check: question bank, pass mark, retries, review of weak topics |
| A whole topic | Module: film, walkthrough, practice and check in one page, with SCORM for the LMS |
| A task or rule for first-line workers, learnt on a phone | Phone-first lesson: a short film, a phone-app walkthrough and 4 or 5 questions, 3 to 7 minutes in all (section 13) |
| SME and stakeholder sign-off | Storyboard first (the builder writes it from the lesson) |

## 3. Films: how people learn from pictures and words

- One idea per scene; about 40 words on screen at most. Short scenes the learner can pause, rewind and skip (segmenting).
- Say it and show it at the same moment: anchor every reveal to the sentence that mentions it (`"s2"`), not to a guessed second.
- Narrate rather than fill the screen with text. Captions are separate and can be turned off; do not repeat the whole narration as on-screen text.
- Signal what matters: one focus highlight at a time.
- Cut decoration. No music under teaching unless asked; no animation that does not explain something.
- Put labels next to what they label. Define a new term before using it.
- Talk to the learner ("you", "we"), in a warm, plain register. Real people and real situations; invent names.
- Narration: sentences of 20 words or fewer, numbers in words where the voice would stumble, acronyms in `pronounce`.

## 4. Walkthroughs

- Draw only screens from screenshots the user supplied, with their real labels, or say clearly that the system is illustrative.
- Each step says what to do and, when it matters, why ("Tick consent. Never save before the customer agrees").
- Use `note` for the one rule people get wrong, `hint` for Try mode, and a realistic but invented record.
- Never show real customer data. Redact or rebuild any screenshot that has it.

## 5. Questions

- Test decisions and application ("A customer says … what do you do?"), not recall of the lesson's wording.
- One clearly best answer. Wrong options come from real mistakes (ask the subject expert what people get wrong), of similar length and tone.
- No "all of the above", no "none of the above", no trick wording, no double negatives.
- Feedback explains why, for the right answer and for each wrong one.
- At least two questions in the bank for every question drawn per objective, so retries are fresh. A number of questions the user gives is the number drawn per attempt.
- Pass mark by risk: 80% by default; 100% only for rules where a single error causes serious harm, with retries. State it as a count as well (80% of 6 questions is 5 correct).
- Failing routes to review of the weak objectives, then a new attempt with new questions.

## 6. Scenarios

- Built from real situations (subject expert input or anonymised transcripts), with invented people.
- Three or four decisions; choices score 0, 1 or 2; each choice has a verdict and feedback naming the better behaviour.
- Every poor choice has a way back, and the best path models the behaviour you want.

## 7. Accessibility (WCAG 2.2 AA)

- Captions on by default, a transcript on the page, keyboard use for everything, visible focus, no flashing.
- Contrast is checked by the builder; never use a light accent colour as text on white.
- Reduced motion is respected; right and wrong are shown with words and icons, never colour alone.
- Custom illustrations need `alt`. Plain English, UK spelling, sentence case.

## 8. Accuracy and sources

- Every fact comes from a source the user supplied or named; list each in `sources`.
- Never invent policy, regulation, numbers, product behaviour or quotes. If something is inferred, add it to the lesson's `checks` list (it prints at the top of the storyboard) and to your summary.
- Put third-party material in your own words; a short quote only with its source.
- Regulated or high-risk topics: storyboard first, build after sign-off.

## 9. Review, versions and sign-off

- The storyboard (script, on-screen text, questions with answers and feedback, scenario tree, sources) is the review document.
- Reviewers use "Copy a review reference" in the player's settings menu to point at a scene and time.
- Every change is a new version: `v2`, `v3`. Never overwrite a published version.
- Write "Approved by …" in `credits` only when the user says who approved it and when.

## 10. Privacy, voice and AI

- Invented names and records only. No personal data in scenarios, screens or questions.
- A synthetic voice is disclosed in the footer automatically. Follow the brand's voice rule; when synthetic voices are not allowed, build with captions only or use a recorded voice file.

## 11. Measuring it

- In the LMS (SCORM): completion, score, pass or fail, and each question's result.
- Useful measures: first-time pass rate, the questions most often missed (fix the teaching, not the question), time from a policy change to live learning, learner rating, and on-the-job measures the business already tracks.

## 12. Updating a lesson

1. Recover the source: `build.py --extract "<published page>.html" > lesson.json`.
2. Change only what the new source requires; list every change.
3. Raise `version`, rebuild, check, and publish as a new file. Keep the old one.

## 13. First-line workers and phones

First-line workers learn in short gaps on shift, often on a shared or personal phone, often without sound.

- One task or rule per lesson, 3 to 7 minutes in all. Lead with the moment it matters ("When you find a spill").
- Show the task in the app people use on shift, with a phone-app walkthrough (`ui.device: "phone"`), so the first real
  attempt is not the first attempt.
- Captions on and readable without sound. Narration helps but must never be needed.
- Big, simple screens: headings of 8 words or fewer, at most 4 cards or bullets, each of 8 words or fewer, one focus at
  a time. Check the phone contact sheet before the laptop one.
- Questions about what to do on the shop floor, the warehouse aisle or the doorstep, with real mistakes as wrong
  answers. A bank of at least 8 so a retry is fresh.
- Plain words; avoid head-office language and acronyms. Real situations and invented people.
- Publish to the place people already go: the app they use on shift (through the SharePoint catalogue) or the LMS.
  Review dates matter: frontline procedures change often, so fill in `owner` and `reviewDue`.
