# FluentPath — progress record

Last updated: 2026-12-27 (a teaching page before every lesson)

## Decisions taken
- **Audience:** Korean-speaking learners (all explanations in Korean).
- **App type:** mobile-first installable web app (PWA) with desktop/tablet layouts. Native apps can come later from the same code (e.g. Capacitor) if needed.
- **Content:** pre-written lessons stored in code and seeded into the database, plus an AI tutor for questions, sentence analysis and writing feedback.
- **Stack:** Next.js 16 + React 19 + Tailwind 4, Supabase (Postgres, Auth, RLS), Claude API (`claude-opus-5-5`, override with `ANTHROPIC_MODEL`), recorded audio files for English (Kokoro voices, `scripts/audio`) with the browser's voice as fallback.
- **Hearts:** used only in unit exams and an opt-in "challenge mode"; normal lessons and all practice are heart-free. Revision returns a heart; hearts regenerate one per 30 minutes.

## Done and verified
| Area | What works | How it was checked |
|---|---|---|
| Curriculum map | 1,028 planned lessons: A1–C2 × 16 units, fixed slot template (vocab, grammar, pronunciation, speaking, vocab 2, grammar practice, reading, listening, writing, [grammar 2], exam). Unwritten lessons show as "준비 중" on the Learn page with an honest "작성 완료" count | unit tests lock the 1,028 count, unique ids and titles |
| Authored lessons | **1,028 of 1,028** curriculum lessons, plus **144 lessons in 7 extra courses** (see below) | tests: every exercise's own answer grades correct, samples meet their own requirements, ids unique |
| Starter level A0 | **300 lessons** before A1 for learners who have never met English: 20 units of 13 lessons, a review and an exam (alphabet, letter sounds, then 525 words and first sentences up to a first conversation). Written as short tables in `src/content/starter/` (`build.ts` describes the format and makes about 2,540 questions from them). Every lesson, review and exam opens with an explanation. New question type: put the letters of a word in order. New learners start here by default; existing learners keep their level, and the level test can place anyone in or above it. Not counted in the 1,028 and not in the database seed. Lesson ids follow position, so only append | `starter.test.ts`; diagnosis and level test suites; onboarding and lessons in a phone-size browser |
| Extra courses | `src/content/extra-courses/`: TOEIC (20), OPIc (16), IELTS Academic (20), real-life conversations (24), work English (20), natural English (20), short stories A1–C2 (24). Shown under Learn → 추가 코스, all open from the start. Not in the database seed | `extra-courses.test.ts`; sample lessons from each course played in a headless browser |
| Answer order | Choice options are mixed on screen (same order each time per question) for every lesson, because content may list the correct one first | browser run |
| Grammar teaching | 57 topics, each with sections A–G, 200+ Korean words, 6 examples, 3–4 mistakes and a comparison table. A1: be동사, 현재시제, have/has, 소유격, 가산·불가산, some/any, there is/are, 현재진행, like -ing, 지시사, can, 시간 전치사, 관사, 날씨 it, 형용사 위치, wh-의문문, was/were, 규칙 과거, want/would like, 제안. A2: 불규칙 과거, be going to, will vs going to, 비교급, as…as, 최상급, 최상급 + I've ever, 과거진행, when/while, 현재 vs 진행, 상태동사, much/many, a few/a little, would you like to, 진행형 미래, 이야기 순서어, 과거 시간절, 현재완료 경험, 경험 vs 과거, been/gone, 방법 부사, 형용사 vs 부사, good/well·hard/hardly, 목적격 대명사, 분리형 구동사, 소유대명사, 제로 조건문, if vs when, unless. Plus 현재완료 topics for B1 | test enforces minimums |
| Teaching before every lesson | Every lesson opens with a Korean explanation before its first question. Grammar and pronunciation lessons use their topic page. The other 576 A1–C2 lessons (reading, listening, speaking, writing, vocabulary) and the 144 extra-course lessons have points, phrases with audio and common mistakes written as plain text in `src/content/intros/<level>.ts` (format in `parse.ts`). Unit exams open with a review page built from the unit's grammar, words and sounds. Explanations teach the skill and never quote the answer or transcript | unit test (no lesson without teaching, minimum length) + browser run |
| Pronunciation | 33 topics (e.g. /r/–/l/, /f/–/p/, th, /v/–/b/, short/long i, plural -s, -ing, teen/ty, can/can't, schwa, /w/, question intonation, weak was/were, -ed endings, linking, gonna/wanna, weak than, superlative stress): mouth position, voicing, Korean-speaker issues, stress, linking, intonation, 10+ examples each; lab with drills and free practice | browser run |
| Vocabulary | 392 entries with IPA, examples, collocations, synonyms/antonyms, usage, register, mistakes; notebook + flashcards | browser run |
| Exercise types | multiple choice, fill-in, word order, translation (both ways), error correction, transformation, listening (recorded audio), pronunciation (speech recognition), reading, writing, speaking | browser run of 3 lessons |
| Feedback | correct answer, why my answer is wrong, explanation, rule, per-option notes, tip, extra example; missed items retried at the end; repeated-mistake detection with a recommended lesson | browser run |
| Explaining mistakes | `src/lib/diagnose/` compares a typed, ordered, dictated or spoken answer with the nearest accepted answer, word by word, and names each mistake (title, why, how to fix; about 100 kinds) with the wrong words struck out. Writing and speaking answers get the missing requirement with a model sentence, plus a proofreader that reports only certain errors. Wrong choices show their own note; 1,320 weak notes were rewritten and `src/content/listen-notes.ts` adds 1,020 for listening. The level test's missed questions show the same explanations | `diagnose.test.ts` runs it over every exercise: no silent wrong answer, no false alarm on the lessons' own English; samples read by eye; browser run |
| Punctuation corrections | Correct-the-sentence items whose only mistake is punctuation or a hyphen no longer accept the sentence unchanged | unit test |
| Gamification | XP table from the spec, progressive levels, streak + milestones + freezes, hearts, Fish Coins, 12 achievements, 3 daily quests + daily-goal bonus, shop with 21 cosmetic items | unit tests + browser run |
| Spaced repetition | new words and missed questions scheduled now → 1 → 3 → 7 → 14 → 30 days; review session | unit test + browser run |
| Profile & stats | level, XP, streak, lessons, words, accuracy, study time, 7-day XP chart, weekly report vs last week, accuracy per skill, achievements, settings (theme, level, goal, challenge mode, private ranking, reminders) | browser run |
| Persistence | guest progress survives reloads (localStorage) | browser run |
| Accounts, cloud sync, leagues, friends (live 2026-12-27) | Email + password sign-up, guest progress kept at sign-in, progress combined across devices by three-way merge (`src/lib/merge.ts`), weekly league, friend codes. Supabase project `fluentpath` (`cazfgttimtkrxzgbcust`, Seoul, free plan) | sign-up, sync, offline changes, league, friends and account switching run in browsers against the online database; promotion, access rules and lost replies tested on a local copy of the server |
| Level test | Adaptive, 10–22 grammar and vocabulary questions (`src/lib/placement.ts`), hand-picked from the unit exams (`src/content/placement.ts`). Places to the nearest group of four units and counts everything before as skipped. Offered in onboarding, on the Learn page until taken, and in Profile. Choosing a lower level by hand clears the result | unit tests, including simulated learners who guess and slip; browser run |
| Skipping a unit | Every unit exam is open from the start. Passing it early (75%, no hearts used) marks the unit as skipped and opens the next one; its lessons stay available and are not counted as studied. Retries draw new questions from the unit's lessons | unit tests + browser run |
| Skips and sync | `placement` in the progress state and the exam's lesson record; the merge keeps the newer test, and a guest's result carries into an account | unit tests |
| Database | full schema with RLS, triggers, league settle / league board / friends RPCs, seed of all content | ran against a local Postgres (PGlite) |
| Build | `next build` passes, TypeScript strict, 28 tests pass, no console errors across pages | |
| Published link | `npm run build:artifact` builds a single-page version (hash routes, same code, `artifact/`) that runs as a claude.ai artifact. Progress is saved in the browser. AI tutor, sign-in, leagues and microphone input are unavailable there; speaking exercises fall back to typing | every page opened headlessly in the built version, plus a headless play-through of all 200 patch lessons in order: 200/200 passed, 0 correct answers rejected, no console errors. Second batch: website build, A1 + A2 U1–U7 (230 lessons) and A2 U8–U16 (94 lessons) played through, 0 rejected, no console errors |

## Built but not yet verified live
- **AI tutor:** route and UI are done; needs `ANTHROPIC_API_KEY` on the server. Without it the page explains what is missing.
- **Speech recognition:** works in Chrome/Edge/Safari; Firefox falls back to typing. Scoring compares recognised words, not individual phonemes.

## Remaining work
1. Accounts: "Confirm email" is off because the built-in Supabase email only reaches the project team. Add an email provider (SMTP), then turn it on and add password reset. The free plan pauses a project after about a week without use.
2. Push code to a GitHub repo and deploy on Vercel.
3. Content: the curriculum is complete. Early batch log:
   - Batch 1 (2026-12-18): A1 U1 l5–l9, A1 U2 l4–l6, l8 → 26/1,028.
   - First patch (2026-12-18, Jian asked for 200): A1 U3–U16 and A2 U1–U4 → 206/1,028 (200 in the patch + the B1 U4 sample).
   - Second batch (2026-12-18, "continue"): A2 U5–U16, 124 lessons → 330/1,028. Website build (`npm run build:web`) and installable PWA added at the same time.
4. Offline support (service worker) for the PWA.
5. Push notifications for streak reminders when the app is closed (currently only while the app is open, after 8 p.m.).

## Lesson audio
The browser's own voice is silent in some places (the browser inside the Claude Mac app finishes at once without a sound), so English is played from mp3 files on the `gh-pages` branch, in `audio/`. They are not on `main`.
- A file's name is a hash of the exact text (`src/lib/audio-key.ts`). Changed or new text simply has no file until it is recorded, and uses the browser's voice meanwhile. If that is silent too, the app says so.
- `scripts/audio/generate.sh <audio folder>` records only what is missing. `LESSONS="regex"` limits it to matching lesson ids; `REDO="text"` records one text again. Expect about 4 texts per second for single words and 1 per second for sentences on 4 cores.
- `scripts/audio/overrides.json` says how to read a text the voice gets wrong. Single letters are already read as their names.
- `scripts/deploy-web.sh "what changed"` builds, records missing audio and publishes, keeping the published audio. Do not replace `gh-pages` with `dist-web` by hand, because that deletes the audio.
