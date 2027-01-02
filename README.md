# IELTS Simulator · Cambridge IELTS 19, 20 & 21 Academic

An offline-first IELTS practice simulator built from the supplied Cambridge IELTS 19, 20 and 21 Academic books and audio recordings. It covers four tests per book with real exam timing, one-play Listening audio, play/pause with a non-seekable progress bar, official answer-key marking, band scores, full/custom/part mocks, persistent progress tracking and study resources.

## Choose your Cambridge number

A **Cambridge 19 / 20 / 21** selector sits in the top bar (and the selected edition is shown in the sidebar). Everything on screen is scoped to the selected book:

- Practice tests, Part mocks, Results, the progress tracker, Study resources, in-progress sessions, completed attempts and best bands are **book-scoped**. Nothing from another Cambridge number is mixed in.
- Switching the book shows only that book's tests, resources, attempts and mocks. A result or mock report opened from history always uses the book it belongs to.
- Old single-book data (Cambridge 19 attempts, mocks and in-progress sessions from earlier versions) is migrated automatically into the Cambridge 19 namespace, so work already started is preserved.

### What each supplied book contains

| Book | What is used | Mode |
|---|---|---|
| **Cambridge 19** | All 4 tests × Listening, Reading, Writing, Speaking; official answer keys; 8 sample Writing answers; all Speaking prompts | Fully structured interactive questions (`src/data/*.js`) |
| **Cambridge 20** | The supplied PDF contains **Listening and Reading only** (4 tests + official answer keys). Writing and Speaking are **not** in that PDF, so they are shown as “Not in book” and are never borrowed from Cambridge 19 or 21. | **Listening: structured question forms** (tables, notes, multiple choice, choose-TWO, matching, map); **Reading: structured passages + real question forms, same layout as Cambridge 19** |
| **Cambridge 21** | All 4 tests × Listening, Reading, Writing, Speaking; official answer keys; 15 pages of official sample Writing answers; all Speaking prompts | **Listening: structured question forms with blanks/options/maps**; Writing: paper mode; **Reading: structured passages + real question forms**; structured Speaking prompts; sample Writing pages as gallery |

### Paper mode (Cambridge 20 & 21)

- **Listening is fully interactive like Cambridge 19:** every Cambridge 20 and 21 Listening part renders real question forms on screen — table completion, notes/forms, multiple choice, choose-TWO, matching with option boxes, flow-charts and labelled maps (Melby Coal Mine for C21 Test 2, Bidcaster for C20 Test 3). You type answers directly into the blanks (no separate answer sheet) and the palette tracks them. The recordings are the supplied per-part audio files (C21 `.mp3`, C20 `.m4a`), play once, and parts auto-advance; answers lock at the end of each part, followed by the 2-minute review. Data lives in `src/data/paperListening.js` (map images in `public/images/`), with official keys still in `src/data/paperBooks.js`.
- **Reading is fully structured like Cambridge 19:** selectable passage text on the left (paragraph labels A–G where the book uses them, subtitles, footnotes), and real question forms on the right (notes/table/summary gap-fill, matching headings/people/sentence endings, sentence completion, multiple choice, TRUE/FALSE/NOT GIVEN, YES/NO/NOT GIVEN, choose TWO letters). Passages live in `src/data/paperReadingPassages.js`, question groups in `src/data/paperReadingQuestions.js`; official keys stay in `src/data/paperBooks.js`. Part practice (Passage 1–3) and full mocks use the same structured UI, copy/paste and drag-drop into gaps, review screen and scoring.

- The original exam pages are rendered as images from the supplied PDFs (`public/papers/c20`, `public/papers/c21`) with Prev / Next and a page-number strip for navigation, plus an enlarge button.
- Answers are entered on an **on-screen answer sheet** beside the paper. Question types are inferred from the official answer key:
  - fixed sets (TRUE/FALSE/NOT GIVEN, YES/NO/NOT GIVEN) become dropdowns;
  - single-letter answers (A–I) become letter dropdowns;
  - “Choose TWO letters” pairs become tick-two-letter rows labelled e.g. `20–21`;
  - gap-fill answers become text boxes with the official alternatives applied.
- Listening uses the supplied recordings: Cambridge 20 `.m4a` files directly, and Cambridge 21 split recordings joined per part (e.g. `C21T1P1.1.mp3` + `C21T1P1.2.mp3` → one part). Play/pause and the non-seekable progress bar work exactly as in Cambridge 19.
- Writing (Cambridge 21 only) shows the original task page on the left and the editor on the right; the result shows the estimated band plus the official sample answer pages from the book.
- Listening and Reading for Cambridge 20 and 21 are interactive (real question forms / passages); the original paper pages and official key pages remain available in Study resources.
- Speaking (Cambridge 21 only) uses the structured Part 1 / Part 2 / Part 3 prompts transcribed from the supplied book.
- Study resources for a paper book include that book's own official answer-key pages and, for Cambridge 21, its official sample Writing-answer pages. Cambridge 20 shows clear “not included in the supplied PDF” messages for Writing/Speaking resources.
- Full and custom mocks automatically include only the sections available for the selected book: four sections for Cambridge 19 and 21, and Listening + Reading for Cambridge 20.

## Run it

```bash
cd ielts-simulator
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

For a production build:

```bash
npm run build
npm run preview
```

The `dist/` folder is a static site. Because it uses hash routing (`/#/test/1`), it can be hosted on any static host without rewrite rules.

## Hosted web app & live updates

- **Web app (GitHub Pages):** https://ashu-sa.github.io/ielts-simulator/
- **Source repository:** https://github.com/ashu-sa/ielts-simulator

The repository and GitHub Pages site are public, so anyone with the link can open the web app. Nothing is uploaded from inside the app itself.

Every push to `main` runs `.github/workflows/deploy-pages.yml`, which runs the tests, builds the web app, packages the over-the-air bundle and deploys `dist/` to GitHub Pages. Pushing a web change is therefore all that is needed to update both the website and the Android app.

### How the app updates itself

1. On launch the app calls `LiveUpdate.ready()` (Capacitor Live Update plugin) so a broken bundle would automatically roll back to the copy shipped in the APK.
2. It fetches `https://ashu-sa.github.io/ielts-simulator/ota/latest.json` in the background. Offline launches simply keep using the installed version.
3. If the manifest has a newer `bundleId` (and the native app is new enough), the app downloads the bundle, verifies its SHA-256 checksum, and queues it with `setNextBundle(...)`. It **never reloads in the middle of an exam** — a small “Update installed — reopen the app to apply it” notice appears instead.
4. On the next launch the new bundle is used. If it fails to call `ready()` within 15 seconds, the plugin rolls back to the previous/bundled version and blocks the bad bundle (`autoBlockRolledBackBundles`). Old bundles are cleaned up automatically (`autoDeleteBundles`).
5. The sidebar footer shows the running version and whether it is the bundled, live-update or web build.

### Small bundles, full offline support

The update zip contains only the app shell (`index.html`, JS, CSS, fonts, icons, small images — about **2.3 MB**). The large media (`public/audio` and `public/papers`, ~360 MB) stays in the APK.

The web app loads media through `/__bundled/...` inside the app. A `RouteProcessor` in `android/app/src/main/java/com/ielts/simulator/MainActivity.java` serves that path from the active live-update bundle if the file exists there, otherwise from the APK's `assets/public/` copy. This means:

- OTA updates stay tiny and fast;
- Listening audio, exam pages and paper images keep working **offline** after an update;
- a future web deploy can still override or add a media file by placing it in the OTA zip at the same relative path (e.g. `audio/...`, `papers/...`).

OTA can only change the web layer. Changes to native plugins, permissions, the app icon or splash screen still need a new APK build; `scripts/build-ota.mjs` records the APK `versionCode` as `nativeVersionCode` in the manifest so older apps ignore bundles that require a newer native shell.

### Publish a web update

```bash
git add -A
git commit -m "Describe the change"
git push
```

Wait for the **Deploy web + OTA to GitHub Pages** workflow to finish. The website is live immediately; the Android app picks up the update on its next launch (or force-close and reopen it). A manual run is available from the repository’s **Actions → Deploy web + OTA to GitHub Pages → Run workflow**.

## Android tablet APK

A signed, installable APK is included:

- **`IELTS-Simulator-v1.1.1.apk`** (also at `ielts-simulator/IELTS-Simulator-v1.1.1.apk` and `ielts-simulator/android/app/build/outputs/apk/release/app-release.apk`)
- **Direct download on the tablet:** https://github.com/ashu-sa/ielts-simulator/releases/latest (the APK is attached to the `v1.1.1` GitHub Release)
- Package: `com.ielts.simulator` · Version 1.1.1 (versionCode 4) · Android 8.0+ (`minSdk 26`, `targetSdk 37`)
- Size: about 375 MB — all Cambridge 19/20/21 audio, exam-page images, answer keys and sample pages are bundled for fully offline use.
- Permissions: the local Capacitor asset server uses the web layer only; **Internet** is used to check GitHub Pages for web updates; **Microphone** is requested only when you press a Record button for Speaking. Progress and recordings stay on the device.
- **Live web updates:** v1.1.0 introduced the self-hosted over-the-air updater (Capacitor Live Update plugin + the media fallback described above). Install v1.1.1 once; web updates after that arrive automatically from GitHub Pages.
- **Android back button / gesture:** v1.1.1 adds native backstack handling through the Capacitor App plugin. See “Android back button & backstack” below. Because this is a native change, it needs this APK (it cannot arrive over the air from v1.1.0).
- **Fresh-start protection:** v1.0.1 cleared any progress saved by earlier builds once. Android cloud backup is disabled (`allowBackup=false`) so reinstalling starts clean. Progress saved in v1.1.0 (and in v1.0.1) is kept across normal updates as long as the APK is signed with the same key.

### Install on a tablet

1. Copy `IELTS-Simulator-v1.1.1.apk` to the tablet (or connect via USB).
2. Open the APK in Files and allow “Install unknown apps” for that file manager when prompted.
3. Or install over USB:

```bash
adb install -r IELTS-Simulator-v1.1.1.apk
```

For a completely clean start, uninstall the old app first (`adb uninstall com.ielts.simulator`).

The APK is signed with the local release key in `android/ielts-simulator-release.keystore` (alias `ielts`; passwords can be overridden with `IELTS_KEYSTORE_PASSWORD` / `IELTS_KEY_PASSWORD` environment variables). The keystore is excluded from git; keep your local copy safe and use the same keystore for future APKs so installs update in place without losing progress.

### Rebuild the APK

```bash
npm run build          # rebuild the web app into dist/
npx cap sync android   # copy dist/ into the Android project, register plugins
cd android
gradle :app:assembleRelease   # or :app:assembleDebug
```

`JAVA_HOME` (JDK 21/27) and `ANDROID_HOME` must point to your JDK and Android SDK. The generated release APK is at `android/app/build/outputs/apk/release/app-release.apk`.

To preview the OTA package locally after a build:

```bash
APP_BUILD_ID=v1.1.0-preview npm run build
node scripts/build-ota.mjs
# outputs dist/ota/<bundleId>.zip and dist/ota/latest.json
```

## What is included

### All four tests × all four skills

- **Listening** — 4 parts / 40 questions per test. The supplied recordings are copied into `public/audio/` and played directly in the browser.
  - Audio starts only after pressing **Start Listening test** or a part-practice start button.
  - A **progress bar** shows the current position (`00:00 / 07:53`) and a **play/pause** button lets you pause and resume the recording. The progress bar is display-only: there are no rewind, fast-forward, skip or click-to-seek controls.
  - Pausing the audio does **not** pause the exam clock; the countdown keeps running (the paused state says so explicitly).
  - The clock starts when the recording first begins and runs on an absolute deadline.
  - Answers for each part lock the moment its recording ends; the next part begins automatically.
  - After Part 4 there is a 2-minute locked review period, then the test submits itself.
  - Listening **part practice** follows the same rule at the end of its single recording: answers lock, a 2-minute review countdown runs (with **Submit practice now**), and the part submits automatically at zero. The review clock is saved, so leaving and resuming returns to the review period.
  - If a tab is refreshed or audio is blocked, the paper and audio position are saved and can be resumed.
- **Reading** — 60-minute countdown, 3 passages and 40 questions per test, question palette, free movement between passages, auto-save, submission confirmation and automatic submission at zero.
  - **Copy / paste / drag-drop from the passage (all books):**
    - **Cambridge 19:** select any words in the passage → a floating **Copy** button appears; the copied text is put on the in-app clipboard (and the system clipboard when allowed). Tap an answer blank and press **Paste → Qn** (one tap, works on tablet touch) or use normal long-press/Ctrl+V paste. On desktop, a selected word can also be dragged straight onto a gap-fill blank.
    - **Cambridge 20 & 21:** Reading now uses the same structured passage-left / question-forms-right layout as Cambridge 19 (passages and question groups converted from the supplied PDFs; original paper images remain available in Study resources). The old paper-mode text toggle (`src/data/paperReadingText.js`) remains as a fallback data source; occasional source typos from the PDFs may remain.
    - Copied text is trimmed and cleaned of wrapping quotes and trailing sentence punctuation before insertion (e.g. selecting `tournaments.` inserts `tournaments`). The in-app clipboard survives leaving/resuming the exam in the same session; the Paste pill appears whenever a gap-answer input is focused, including the note/table inputs on the C19 side.
- **Writing** — 60-minute countdown, Task 1 and Task 2, live word counts, chart enlargement, auto-save, an estimated practice band with criterion-by-criterion feedback, and built-in **AI examiner grading** (Google Gemini 3.6 Flash direct, high thinking; automatic fallback to 3.1 Flash Lite / OpenRouter) with the offline estimate kept as fallback.
- **Speaking** — an interactive **voice simulation**: the examiner asks each question aloud (device TTS), your microphone records only while you speak, the conversation moves on automatically, Part 2 runs the 1-minute prep + 1–2-minute long turn, and the AI examiner then grades every recorded answer. A self-assessment rubric remains as the fallback when AI grading is unavailable.

### Part mocks, custom mocks and individual parts — **Part mocks** hub (`/#/part-mocks`)

- **Single-section mocks** — take only Listening, only Reading, only Writing or only Speaking, straight from a 4×4 test/skill matrix. Each keeps its own best band and uses the full section timer.
- **Custom mock builder** — choose a test and any combination of the four sections (for example Listening + Reading, Writing + Speaking, or Reading only). Selected sections run back-to-back, each unlocks the next, and the final report combines just the selected sections into an overall band.
- **Full mock** — all four sections from the Dashboard, Practice Tests page or a test page.
- **Individual part practice** — every sub-part of every test, with an instant score:
  - Listening **Part 1–4** (10 questions, one recording played once; answers lock when it ends, then a 2-minute review runs before automatic submission — or press **Submit practice now**).
  - Reading **Passage 1–3** (13/13/14 questions, 20-minute timer, submit or auto-submit).
  - Writing **Task 1** (20 min) or **Task 2** (40 min) on its own, with an estimated task band.
  - Speaking **Part 1 / 2 / 3** on its own, with part timers and self-assessment.
- For Listening and Reading parts, the result shows the exact raw score (e.g. **8 / 10**), a 10-question/13-question/14-question accuracy percentage, the official answer review, and an indicative **band equivalent** obtained by scaling that part to a 40-question section. Part attempts never overwrite full-section best bands on their own — but **once every part of a section is completed** (Listening 1–4, Reading 1–3, Writing 1–2, Speaking 1–3) the best parts are combined into a derived section result flagged **“from parts”**: Listening/Reading sum raw marks and convert with the 40-question band table, Writing uses Task 1 × 1/3 + Task 2 × 2/3 rounded to the nearest half band, and Speaking averages the three part bands rounded to the nearest half band. Partial progress is shown as **Parts X/Y done** on test cards; combined results update the exam section best bands, Dashboard, Tests page, Part mocks table and Results (the best full-section attempt still wins if it is higher than the combined band).
- Part practice is reachable from the Part mocks hub and from the four skill cards on each test page.
- The same section also appears in **Results** with a label such as “Listening Part 1 · Test 1” or “Reading Passage 2 · Test 1”.

### Speaking Simulator — separate section (`/#/speaking-simulator`)

A dedicated **Speaking Simulator** section (own sidebar item, own routes, own results store) based on the YouTube playlist **“IELTS speaking simulator” by Anfisa Vasilyeva** (`PLwKcPOoWwawyayaq8w8TVZ1oprCRonnCO`, 59 unique videos). It is deliberately **not** part of any Cambridge test, part mock, book Results, Dashboard skill band or mock report.

- **Video sessions:** choose a playlist video, press **Start simulator & record my voice**; the YouTube examiner video plays in the page (YouTube IFrame API) and live captions appear for the four videos that have official captions. For the other 55 videos, an examiner transcript was generated offline from the video audio with Whisper (base.en after silence removal) and is bundled in `src/data/speakingSimulator.js` — no runtime transcription cost.
- **Automatic voice recording whenever you speak:** `src/lib/speechVad.js` listens to the microphone through Web Audio and uses energy-based voice activity detection. Silence (while the examiner talks or while you think) is not recorded; each spoken answer becomes its own 16 kHz mono WAV clip with a timestamp. A live level meter and pulsing **Recording your answer…** state show when speech is being captured, and each clip appears with playback while the session is running. Nothing is sent anywhere until you finish/grade.
- **AI analyses both sides:** finishing stops the recording and saves a simulator attempt (separate `localStorage` key `ielts19.speakingSimulator.v1` and audio in IndexedDB under the attempt ID). When AI grading is configured and automatic grading is on, the result page sends **the examiner-side transcript/questions** plus **your recorded answers** as `inline_data` WAV audio segments to the configured AI provider (Google Gemini direct, or OpenRouter fallback). The prompt asks the model to analyse both sides of the exchange (examiner prompts vs candidate answers) and return IELTS Speaking criteria scores, strengths, improvements, feedback, an **interaction analysis**, a **question-by-question breakdown** (Examiner / You / AI analysis), and a transcript of your speech.
- **Result page:** shows the AI band ring and four criterion bars, the two-sided interaction analysis, question-by-question comparison, both transcripts (examiner video transcript and AI transcript of your answers), recorded answer players and Regrade/Retry. AI grading runs automatically with the build-configured AI model (`gemini-3.6-flash` via Google Gemini direct, high thinking).
- **Separate history & cleanup:** simulator sessions are listed and deleted only inside the Speaking Simulator section. Deleting a session (or clearing all app data) also clears its stored audio. Simulator attempts never appear under any part, part mock, book Results or mock report.
- **Requirements:** internet access for the YouTube video; microphone permission; the build's configured AI grading (model `gemini-3.6-flash` via the Google Gemini API, high thinking). The AI prompt notes that captions/ASR may contain small errors and that no-speech/unclear segments cannot be graded.

### Full mock test

Start a full mock from the Dashboard, Practice Tests page, a test page or the custom builder. A full mock runs Listening → Reading → Writing → Speaking; a custom mock runs only the selected sections in that order. Each completed section unlocks the next, and the final report shows the section bands, the overall mean (of four sections, or of the selected sections), and where to focus next.

**Already-completed sections prompt:** when a full mock is started for a test where some sections have already been completed before (latest completed full-section attempt per section for that book/test), a prompt lists the completed sections with their band/date and the remaining sections. The candidate can **Skip done & continue** (the new mock is prefilled with the previous attempt IDs, starts with the first missing section and still takes the mock-only 2-minute sticky-note break before it; skipped results are included in the final mock report), **Retake full mock** (fresh mock from the first section), or **Cancel**. If all sections are already complete, the prompt offers **View combined report** (from the completed results) or Retake full mock. A new mock with no completed sections starts directly at Listening as before.

### Mock-only sticky-note break (full mock & part mock)

Between sections of a **full mock** or a multi-section **part/custom mock**, continuing to the next section goes through a mock-only break (`/#/mock-break/:mockId`) — a feature that exists only in mock practice:

- Clearly labelled **“Mock-only break · not in the real exam”**: the page explains that the real IELTS exam has **no break, no extra thinking time and no sticky-note preview** between sections.
- Gives **2 minutes of extra time** (`MOCK_BREAK_SECONDS = 120`) with a live countdown and progress bar, plus **Move to X now** and **Back to results** buttons.
- Shows the relevant **sticky notes for the upcoming section** (overview + part tabs, the same sticky notes used on exam intro screens) so you can skim them before moving on.
- When the timer reaches 00:00 it automatically moves to the next section’s start screen. It does **not** auto-start the exam timer/audio — you still press Start there.
- The result-page banner says **“Sticky-note break → Reading”** (and explains the break is mock-only); the same break is used from a completed part-mock result, a partially complete mock report and the Dashboard/Part mocks tracker **Resume** link when the next section has not been started yet.
- No break before the first section and no break after the final section (the final result links to the mock report). If the next section already has a saved in-progress session, Resume skips the break and goes straight to that section. Complete mocks redirect from the break URL to the mock report.
- Back stack: after “Move now” (or auto-advance) the next section replaces the break page in history, so Back returns to the previous section’s result.

### Marking and band scores

- Listening and Reading are marked automatically against the official **Cambridge IELTS 19 Academic answer key** (pp. 120–127).
- Case, punctuation and accepted alternatives from the key are applied (`railway(s)`, `labour / labor`, `11 / eleven (am)`, `3.30 / three thirty / …`, etc.).
- Two-letter questions (“Choose TWO letters”) accept either order and give credit for each correct letter.
- Raw scores are converted with standard indicative IELTS Academic band tables. The book's own “If you score…” readiness guide is shown on each objective result.
- Overall band = mean of the four section bands, rounded to the nearest 0.5.

### Exactly how Writing and Speaking are graded

Writing and Speaking are graded by an **AI examiner** through the **Google Gemini API** (`generativelanguage.googleapis.com`, direct `generateContent`), using the build's configured key and model. An OpenRouter key/model can be embedded as an automatic fallback if Gemini fails. The offline Writing heuristic estimate and Speaking self-rating remain transparent fallbacks, are always kept for comparison, and are used if AI grading is unavailable or fails. Every result labels which path produced the band, and all bands are practice estimates — not official IELTS scores. There is **no separate AI settings screen or sidebar item**; AI grading is built in and runs automatically after submitting Writing/Speaking (and after finishing a Speaking Simulator session).

**AI grading with Google Gemini + OpenRouter fallback (built in)**

1. **Configuration (build-time, not in the UI):** `src/lib/ai.js` reads `VITE_GEMINI_API_KEY` and `VITE_GEMINI_MODEL` first (Gemini direct), then `VITE_OPENROUTER_API_KEY`, `VITE_OPENROUTER_MODEL` and `VITE_OPENROUTER_REASONING` (fallback). Local development uses the git-ignored `.env.local`; the GitHub Pages deploy workflow injects `VITE_GEMINI_API_KEY` from the `GEMINI_API_KEY` GitHub Actions secret and `VITE_OPENROUTER_API_KEY` from `OPENROUTER_API_KEY`. The primary Gemini model is **`gemini-3.6-flash`** (stronger high-reasoning Flash model; supports **audio + image input** and **high thinking**). Requests go to `https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent` with `x-goog-api-key`, `generationConfig.thinkingConfig.thinkingLevel = 'high'`, `responseMimeType = 'application/json'`, and generous output-token budgets (Writing 8k, Speaking 8k, Simulator 10k). If the stronger model errors, stalls past ~60s or is busy (503/429), the app automatically retries with the fast `gemini-3.1-flash-lite` (same high-thinking JSON mode); if that also fails and an OpenRouter key is embedded, OpenRouter is tried as a last resort with `reasoning: { effort: 'high' }` + `response_format: { type: 'json_object' }`. Stronger Gemini Pro/4-tier models were quota-blocked (429) or unavailable (503) on this key, and non-Google flagships on OpenRouter require credits (the OpenRouter balance is exhausted; audio also needs a $0.50 minimum balance).
2. **Security note:** because this is a static GitHub Pages / client-side app, the build-time keys are embedded in the deployed JavaScript bundle (and OTA zip) and can be extracted by anyone who inspects the public site or APK. Do not commit keys to git; keep tight billing/credit limits on the Google/OpenRouter keys and rotate them if abused. Calls go directly from the browser to Google Gemini (or OpenRouter for the fallback); usage is billed to the account that owns the active key.
3. **Writing:** each task is sent to the model with the official task prompt, computed word count and (for Task 1) the chart/task image as inline base64. The model returns the four criterion scores in 0.5 steps, 3–4 strengths, actionable improvements and examiner feedback. The task band is the average of the four criteria rounded to the nearest 0.5; a full test is combined as **Task 1 × ⅓ + Task 2 × ⅔**. Empty/near-empty tasks (<20 words) score Band 0 locally without an API call.
4. **Speaking:** recordings (Part 2 records automatically; the Record button works in Parts 1 and 3 too) are decoded in the browser and re-encoded as **16 kHz mono WAV** (capped at 8 MB per grading request; extra recordings are shortened/omitted with a note). They are sent with the questions and your Part 2 notes as inline WAV audio. The model transcribes the speech and returns Fluency & Coherence, Lexical Resource, Grammar and Pronunciation scores, strengths, improvements, feedback and a transcript. The band is the mean of the four criteria rounded to the nearest 0.5.
5. **Speaking Simulator:** the examiner-side transcript plus the candidate's VAD-captured answer clips are sent with the same high-thinking JSON configuration; the model returns the criteria, band, interaction analysis and question-by-question breakdown.
6. **Automatic + manual controls:** every new Writing/Speaking/Simulator attempt is graded automatically when its result page opens. Writing and Simulator results keep a **Regrade** button; failures show **Retry AI grading**. Writing keeps its answers, and Simulator keeps its audio; Speaking retries use the saved audio until a grade succeeds.
7. **One AI band becomes the result:** on success the attempt/result is patched with its `ai` evaluation and `band` is replaced by the AI band, so best bands, Dashboard, Tests page, Results, part aggregation and mock reports update automatically. The offline Writing estimate / Speaking self-rating remains visible for comparison and is used whenever AI grading fails.
8. **Audio handling:** recordings are stashed in memory and IndexedDB (`ielts-simulator-audio`) while waiting to be graded and deleted after a successful Speaking grade (Speaking Simulator keeps clips for replay/regrade until its result is deleted). If no recording exists, the result explains that AI Speaking grading needs audio and links to retake and record.
9. **Errors:** Gemini quota/key/model errors, OpenRouter fallback errors (402 credits, 429 limits) and network timeouts show a clear message with **Retry AI grading**. There is no Settings link; errors are resolved by retrying or by updating the build configuration. The existing fallback band stays visible.

### Speaking voice simulation (`/exam/speaking/<test>` and `/part/speaking/<test>/<part>`)

Speaking is no longer a page of static questions with a recorder. It behaves like an examiner in the room:

1. **The examiner speaks.** Questions are read aloud with the browser/Android speech-synthesis voice (mute with **Voice off**; the transcript always stays on screen). Part 1 opens with the standard examiner warm-up (name, where you live, work/study) and then the book's topic questions; Part 3 opens with the examiner's transition into the discussion.
2. **One question at a time, in a conversation feed.** Each examiner turn appears as a bubble; when you answer, your recorded answer appears under it with playback. The next question is asked automatically about two seconds after you stop speaking (or press **Next question**). **Repeat question** replays the current question.
3. **Automatic voice recording.** `src/lib/speechVad.js` gates the microphone on speech energy, so silence while the examiner talks or while you think is not recorded. Each answer becomes its own 16 kHz WAV clip tagged with the question it answers. A live level meter and pulsing mic show when you are being recorded.
4. **Part 2 keeps real exam timing.** The cue card is read aloud; you get one minute to prepare notes (**Your notes** are sent to the AI only as context), then the long turn starts at 00:00 and runs to two minutes. Both timers keep counting if you leave the tab.
5. **AI grading at the end.** When you press **End & grade now** or finish the final part, the flow sends the examiner questions + your answer recordings (with their question text and timestamps) to the built-in Gemini examiner (high thinking) with high reasoning. You get the four criterion scores, band, strengths, improvements, feedback and an AI transcript of what you said. If grading fails you can **Retry AI grading** or **Rate myself instead** (the rubric + your recordings), so no sitting is lost.
6. **Same result plumbing.** The AI band becomes the attempt band, so best bands, Dashboard, Tests page, Results, part aggregation and mock reports update automatically. Part practice (Part 1/2/3) uses the same simulation with only that part's questions.

**Writing — offline heuristic estimate (fallback / when AI is off)**

1. Each task is scored out of 9 on the four official criteria:
   - **Task Achievement / Task Response** — word count versus the minimum (150 for Task 1, 250 for Task 2), presence of an overview for Task 1 or a clear position for Task 2, coverage of both views where the prompt asks for discussion, data references/comparisons for Task 1, examples and conclusion for Task 2.
   - **Coherence & Cohesion** — paragraph count, whether a one-block answer is penalised, how many distinct linking devices are used and how appropriately.
   - **Lexical Resource** — variety of content words, proportion of longer words (8+ letters), presence of 10+ letter words, repetition of the most frequent content word, and common spelling slips.
   - **Grammatical Range & Accuracy** — average and variation in sentence length, range of complex/subordinate structures, punctuation, and detectable errors such as lowercase “i”, repeated words, doubled spaces, common misspellings and subject–verb patterns.
2. The task band is the average of the four criterion scores, rounded to the nearest 0.5. Under-length answers are capped (below the minimum → at most 5.0; under 60–64% of the minimum → at most 4.5), and a single unparagraphed Task 2 essay is capped at 6.0. The heuristic never awards above 8.5.
3. The full Writing band combines the tasks the official way: **Task 1 × ⅓ + Task 2 × ⅔**, rounded to the nearest 0.5. For single-task practice, the task band is shown directly.
4. Every Writing result shows the four criterion scores, what worked, how to raise the band, your answer, and the official candidate sample answer with the book's examiner comment.

**Speaking — self-assessment against the four criteria (fallback when AI grading fails or is unavailable)**

1. Without AI grading, no audio leaves the browser tab and no speech-to-text or AI pronunciation analysis is performed. With AI grading enabled, recordings are sent to the configured AI provider only when you save a result or click Grade with AI, as described above.
2. If the AI examiner cannot grade (no key on the build, network error after retry, or you choose **Rate myself instead**), you rate yourself from 0 to 9 (in 0.5 steps) on **Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, and Pronunciation**, with your recordings available to listen back.
3. The Speaking band is the mean of those four ratings, rounded to the nearest half band. In a full mock, that band feeds into the overall band alongside the other three sections.
4. Recording is optional; without AI grading it exists so you can listen back before rating yourself. With AI grading on, record at least one answer to receive an AI Speaking band.

All 8 official sample Writing answers with examiner comments from the book are available on each Writing result and in **Study resources**.

### Study resources

- Raw-score → band tables for Listening and Academic Reading.
- The book's “If you score…” readiness table.
- Overall-band rounding explanation.
- All eight official sample Writing answers with examiner comments, filterable by test and task.
- Every Speaking prompt from all four tests.
- Plain-English exam format guide and a clear “what's official vs estimated” section.

### Exam sticky notes — from the video + preparation guide

The **Sticky notes** page in the sidebar distils two sources into revision notes for every section and every part:

1. **YouTube video:** “IELTS 2027 Complete 11 Hour Course” by IELTS Advantage (video ID `xGtKdsVxV8A`, 11 h 24 m) — transcript analysed chapter by chapter.
2. **PDF guide:** “The Complete IELTS Preparation Guide” (237 slides, `The-Complete-IELTS-Preparation-Guide.pdf`) — all slides analysed, including OCR of the visual essay-structure slides.

**Contents:** **286 sticky-note tips** — 117 of them from the PDF guide:

| Section | Sticky notes | Covers |
|---|---|---|
| Listening | 84 | overview + Parts 1–4 (guide: 3 game changers, exam-condition practice, mistake analysis, prediction, all 8 A-to-Z question types, map language, numbers/letters/dates, signposting, connected speech, answer sheet) |
| Reading | 65 | overview + Passages 1–3 (guide: myths, five-level pyramid, five skills, close reading, matching-headings 6-step method, all 12 A-to-Z question-type strategies) |
| Writing | 53 | overview + Task 1 / Task 2 (guide: Task 2 Crash Course 9-step framework, Birthday Cake paragraph strategy, question types, Structures Guide for all essay types) |
| Speaking | 63 | overview + Parts 1–3 (guide: 5 principles, marking criteria, pitfalls, real-vocabulary method, part-by-part strategies) |
| Vocabulary | 21 | overview + Read & Listen / Record / Review (from the guide’s Vocabulary Improvement Plan) |

- **Sticky notes only** (no flashcards): colour-coded by kind (strategy, trap, timing, language, structure, checklist, mindset), each showing its source — a video timestamp (e.g. `04:26:35 · Part 2 Strategy`), a guide slide number (`Guide · Slide 235`) or an **Exam essential** badge where neither source covers the point.
- **Page navigation:** section tabs (Listening, Reading, Writing, Speaking, Vocabulary) → part tabs (Overview, each part, and **All notes** to show every sticky note in that section at once), with coverage notes explaining when a part is not in the source video/guide or blends both.
- **Before every exam or part starts**, the exam intro screen shows the relevant sticky notes:
  - part practice → sticky notes for that exact part (e.g. Listening Part 1, Speaking Part 2, Writing Task 1);
  - full section → overview sticky notes plus tabs for each part so nothing is skipped;
  - a **Sticky notes below ↓** chip scrolls straight to them, and **Open all sticky notes** jumps to that section/part on the Sticky notes page.
- **Honest sourcing:** the video covers Task 2 essay writing, Speaking Parts 1–3, Reading principles/skills/strategy and Listening fundamentals; the PDF guide covers Listening + Reading A-to-Z question types, Speaking, Task 2 and a Vocabulary plan. **Writing Task 1 is not covered in either source**, so its notes are clearly marked “Exam essentials”; mixed parts are labelled “Video + guide”; paper-test 10-minute transfer advice is adapted to this app’s 2-minute locked review where relevant.
- The old `/flashcards` links redirect to `/notes` so existing bookmarks keep working.

Data lives in `src/data/examTips.js` (generated from the transcript + guide extraction); the Sticky notes page is `src/pages/StickyNotesPage.jsx`; sticky-note rendering and pre-exam notes are in `src/components/StickyNotes.jsx` (used by `ExamIntro.jsx`).

## Android back button & backstack

The app now handles the Android system back button and back gesture properly (in the web version, the browser’s own Back button works as usual):

- **Inside the app:** Back walks the in-app history stack one screen at a time — for example Dashboard → Practice tests → Test 1 → Listening Part 1 → Back → Test 1 → Back → Practice tests → Back → Dashboard.
- **Open dialog or zoomed exam page:** Back closes the topmost modal/zoom viewer first and stays on the current page (including mid-exam).
- **At the first screen (Dashboard with nothing left in history):** Back sends the app to the background (`moveTaskToBack`) instead of closing it, so returning from Recents restores the exact place.
- **Finishing an exam/section:** The result page replaces the completed exam entry in history, so Back from a result goes to the Test page/hub instead of reopening a finished exam. In a full mock, each section’s result replaces its exam screen while “Continue to …” pushes the next section, so Back from a later section’s result naturally steps through the earlier results.
- **Saved progress:** Leaving an exam with Back keeps the in-progress session saved; Resume picks it up where it stopped (for Listening, audio resumes from the saved position).

Implementation: `@capacitor/app` emits the native `backButton` event → `src/lib/nativeBack.js` closes overlay handlers registered in `src/lib/backHandlers.js` (used by `Modal.jsx`) or calls `window.history.back()` using React Router’s history index, and calls `App.minimizeApp()` at the root.

## Tracking everything you start

Nothing you start is thrown away when you begin something else.

- **Every mock is kept separately** — full mocks, 2-section mocks, single-section mocks and every individual part attempt live side by side. Starting a new mock no longer replaces an earlier in-progress or completed mock.
- **Dashboard tracker** — a **“Started & saved for later”** panel lists:
  - every mock in progress, with section dots, completed count, next section and a **Resume** button;
  - every single section or part practice in progress (e.g. “Reading · Test 3 · 1 of 40 answered”, “Writing Task 2 · Test 4 · 22 words written”, “Speaking Part 2 · Test 2 · preparation minute”), with **Resume**;
  - completed mocks with their overall band and a **Report** link.
- **Part mocks hub** shows the same tracker, including the full completed-mock list.
- **Resume works mid-section**:
  - Listening keeps answers, current part, audio position and remaining clock estimate, even inside a specific mock;
  - Reading keeps answers and remaining time;
  - Writing keeps both answers and remaining time;
  - Speaking keeps the current stage, Part 2 notes, ratings and remaining prep/talk deadlines.
- **No cross-contamination**: a mock-scoped section session is keyed to that mock (`reading@mock_x`), so it never collides with standalone single-section practice or another mock of the same test.
- **Discard** buttons are available for in-progress items. Discarding a mock removes its unfinished state only; attempts already submitted stay in Results. Completed mock reports can be removed from the tracker without deleting attempt history.

### Deleting results

- **Delete one result:** use the trash button on each row in **Results**, the **Delete result** button on any result page (structured, paper, part or mock-linked), or **Delete mock results** on a completed mock report. Every delete asks for confirmation first.
- **Delete all results for the selected Cambridge book:** **Delete all** next to the Results filters. This removes all completed attempts and mock records for that book only.
- **What updates automatically:** best bands, the personal-best ring, test-page chips, part-practice bests, the dashboard tracker and mock reports are all derived from stored attempts, so they refresh immediately after a deletion.
- **Mock-linked results:** deleting one section result from a mock removes that section from the mock and makes it the next section to continue/retake; deleting all of a mock's sections (or using **Delete mock results**) removes the mock record and its mock-scoped in-progress sessions too.
- **Book isolation:** results and mocks from the other Cambridge books are never touched.
- **In-progress drafts:** single practice sessions that have not been submitted yet are kept when results are deleted (including **Delete all**). Discard them individually from the tracker for a completely fresh start.

Everything is stored in the browser's `localStorage`:

- `ielts19.book.v1` — currently selected Cambridge book (19, 20 or 21).
- `ielts19.attempts.v1` — completed attempt history (up to 200 attempts), including full-section, mock and part-practice results; every attempt carries its `book`, with older attempts defaulting to 19.
- `ielts19.mocks.v1` — every full/custom/part mock started on this browser (up to 60), each with its `book`, selected sections, next section and attempt links.
- `ielts19.session.v2.<book>.<test>.<section>[.<pN|tN>][@<mockId>]` — in-progress state for full sections, individual parts and mock-scoped sections. Legacy `v1` sessions are migrated to the Cambridge 19 namespace automatically.
- `ielts19.ai.v1` — legacy/fallback AI settings only. When the build embeds `VITE_GEMINI_API_KEY` (or `VITE_OPENROUTER_API_KEY`), the embedded provider/key/model/auto-grade/reasoning settings take precedence and this key is ignored. No settings UI is exposed.
- `ielts19.speakingSimulator.v1` — Speaking Simulator sessions only (video id/title, examiner transcript, recorded-answer metadata, AI analysis/band). Never mixed into `ielts19.attempts.v1`, so book Results, part aggregation and mock reports stay untouched. Recorded clips are kept in IndexedDB (`ielts-simulator-audio`) for replay/regrade until the simulator result is deleted (or `clearAllData()` runs).

No account or server is needed at runtime. The only network request the app makes for learning content is to `generativelanguage.googleapis.com` (Google Gemini) for built-in AI grading, or `openrouter.ai` for the fallback provider. Without AI grading, Speaking recordings are object URLs held in memory for the current tab only; spoken-stage progress, notes and ratings are persisted, but recordings from before a page refresh are not retained. With AI grading enabled, recordings waiting for a grade are also temporarily stored in IndexedDB and deleted after a successful grade (or when the result is deleted).

## Project layout

```
src/
  data/
    listening.js   4 tests × 4 parts, all questions and notes/tables
    reading.js     4 tests × 3 passages, all questions and diagrams data
    writing.js     4 tests × 2 tasks, images metadata, official samples
    speaking.js    4 tests × 3 parts, all prompts
    answers.js     official Cambridge 19 Listening & Reading answer keys
    paperBooks.js  Cambridge 20 & 21 page ranges, official keys, writing/speaking data
    paperReadingText.js  selectable reading-passage text extracted from the Cambridge 20 & 21 PDFs (legacy fallback)
    paperReadingPassages.js  structured Cambridge 20 & 21 reading passages (title, subtitle, labelled paragraphs, footnotes)
    paperReadingQuestions.js structured Cambridge 20 & 21 reading question groups (all 40 questions per test)
    paperListening.js  structured Cambridge 20 & 21 listening question forms (4 tests × 4 parts each, maps + flow-chart)
    speakingSimulator.js  Anfisa Vasilyeva playlist metadata + 59 videos with examiner transcripts (4 YouTube captions, 55 offline Whisper transcripts)
    examTips.js    sticky-note tips for every section/part (video + preparation guide PDF)
    tests.js       book registry + Cambridge 19 structured tests
  lib/
    scoring.js     normalisation, alternatives, multi-letter scoring
    band.js        band conversion & overall rounding
    writingEval.js heuristic Writing evaluation
    storage.js     book-scoped attempts, sessions, multiple mocks + legacy migration
    paperScoring.js answer-sheet type inference, part ranges and paper marking
    assets.js      asset URL resolver (GitHub Pages sub-path + native /__bundled__ media)
    ota.js         self-hosted live-update client (manifest, checksum, next-launch apply)
    nativeBack.js  Android back button → close overlay / in-app history / minimize at root
    backHandlers.js  overlay close-handler stack used by Modal and nativeBack
    readingCopy.js in-app clipboard, answer cleaning, paste insertion, drag/drop helpers
    mockFlow.js    mock-only break timing + next-section path logic (break vs direct resume)
    ai.js          Gemini generateContent client + OpenRouter fallback (high thinking/JSON), prompts, JSON validation, Writing/Speaking/Simulator AI graders, WAV encoder, build-time config
    speakingAudio.js  temporary in-memory + IndexedDB storage for Speaking recordings awaiting AI grading
    useAiGrading.js   result-page hook: auto-grade, retry, patch attempt band + ai result
    speechVad.js      voice-activity recorder used by the Speaking simulation and Speaking Simulator (Web Audio PCM → 16 kHz WAV)
    examinerVoice.js  examiner text-to-speech (question read aloud, voice selection, mute)
    speakingPrompts.js examiner question queues for Part 1/2/3 (warm-up + book questions, cue card)
    simulatorStorage.js separate localStorage store for Speaking Simulator sessions
    useSimulatorGrading.js  result-page hook for two-sided simulator AI analysis/regrade
    hooks.js       deadline countdown + tick hook
  context/         BookContext (selected Cambridge number)
  components/      exam intro (+ pre-exam sticky notes), top bar, book switcher, progress tracker, sticky notes,
                   question renderer, band ring, modal, update notice
  pages/           Dashboard, Tests, Test, Listening/Reading/Writing/Speaking exams (full + single-part modes),
                   PartMocksPage (single-section & custom mocks + part hub), PartExamPage, PartResult,
                   PaperExam (Cambridge 20/21 Listening/Writing paper mode), MockBreakPage, results, mock report, resources, StickyNotesPage,
                   SpeakingSimulatorPage (playlist hub),
                   SpeakingSimulatorSessionPage (video + auto voice recording), SimulatorResultPage (two-sided AI analysis)
public/
  audio/           Cambridge 19/20/21 recordings (test1-part1…, c20/, c21/)
  papers/          original Cambridge 20 & 21 exam pages, answer keys and sample Writing pages
  images/          writing task charts and the Listening Test 1 map
scripts/
  build-ota.mjs    packages dist/ota/<bundleId>.zip + latest.json for in-app updates
.github/workflows/
  deploy-pages.yml tests → build → package OTA → deploy dist/ to GitHub Pages
android/           Capacitor Android project (MainActivity has the /__bundled__ media route)
tests/
  core.test.mjs    scoring, keys, bands, writing evaluation checks
```

## Tests

```bash
npm test
```

Checks include: Cambridge 20/21 Listening structured data (4 tests × 4 parts × 10 questions, placeholders/items match ranges, answer letters belong to option boxes, perfect 40/40, Cambridge 19 untouched) and structured Cambridge 20 Reading (3 passages, 40 questions); Speaking voice-simulation prompt queues (warm-up + every book question, Part 2 cue card text, Part 3 transition, part practice isolation)  and Speaking Simulator playlist data (59 unique videos, examiner transcripts present, caption segments sorted) and separate storage isolation from Cambridge book attempts; VAD helpers and simulator AI prompt/normalisation/audio message validation with mocked OpenRouter; every objective section covers questions 1–40 exactly once with a key; all-correct official keys yield 40/40 for every test (Cambridge 19, 20 and 21); structured Cambridge 20/21 Reading data validation (40 questions per test, passage mapping 13/13/14, placeholders/items match ranges, answer letters belong to options, passages present); Cambridge 20/21 official keys, part ranges, TRUE/FALSE/NOT GIVEN and two-letter either-order scoring; gap alternatives and partial credit; band conversion/rounding; part aggregation (Listening/Reading raw sums, Writing 1/3–2/3 weighting, Speaking average, partial progress, full-section best precedence); full-mock skip prefill and next-section/break routing; Writing evaluation edge cases; AI grading JSON parsing/validation, Gemini request/translation/error mapping, OpenRouter fallback request/error mapping, Writing weighting/empty-task handling, Speaking multimodal audio messages and AI band normalisation (all with mocked OpenRouter responses — no real API key is used in tests).

## Source material

All test questions, passages, answer keys, sample Writing answers, Speaking prompts, audio and chart images come from the supplied files in the parent folder:

- `Cambridge IELTS 19 Academic l[@cambridge_library].pdf`
- `T1 P1 … T4 P4` MP3 recordings

Text was extracted from the PDF and lightly normalised for screen display (typography, OCR artifacts and layout). Where the book's examiner comment quotes a candidate error, the sample answer preserves it so the comment and answer line up. The original book content remains © Cambridge University Press & Assessment 2024; use it for personal practice only.
