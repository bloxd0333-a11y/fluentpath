# FluentPath — progress record

Last updated: 2026-12-18 (batch 1)

## Decisions taken
- **Audience:** Korean-speaking learners (all explanations in Korean).
- **App type:** mobile-first installable web app (PWA) with desktop/tablet layouts. Native apps can come later from the same code (e.g. Capacitor) if needed.
- **Content:** pre-written lessons stored in code and seeded into the database, plus an AI tutor for questions, sentence analysis and writing feedback.
- **Stack:** Next.js 16 + React 19 + Tailwind 4, Supabase (Postgres, Auth, RLS), Claude API (`claude-opus-5-5`, override with `ANTHROPIC_MODEL`), browser Web Speech API for audio.
- **Hearts:** used only in unit exams and an opt-in "challenge mode"; normal lessons and all practice are heart-free. Revision returns a heart; hearts regenerate one per 30 minutes.

## Done and verified
| Area | What works | How it was checked |
|---|---|---|
| Curriculum map | 1,028 planned lessons: A1–C2 × 16 units, fixed slot template (vocab, grammar, pronunciation, speaking, vocab 2, grammar practice, reading, listening, writing, [grammar 2], exam). Unwritten lessons show as "준비 중" on the Learn page with an honest "작성 완료" count | unit tests lock the 1,028 count, unique ids and titles |
| Authored lessons | **26 of 1,028.** A1 Unit 1 complete (10/10), A1 Unit 2 complete (10/10), B1 Unit 4 (6/11) | tests: every exercise's own answer grades correct; ids unique; headless play-through of all 20 A1 lessons incl. exams, no errors |
| Grammar teaching | be동사, 현재시제, 현재완료, 현재완료 vs 과거: sections A–G, 200+ Korean words, 6 examples, 3–4 mistakes, comparison table | test enforces minimums |
| Pronunciation | /r/–/l/, /f/–/p/, th: mouth position, voicing, Korean-speaker issues, stress, linking, intonation, 12 examples each; lab with stress/linking/intonation drills and free practice | browser run |
| Vocabulary | 32 entries with IPA, examples, collocations, synonyms/antonyms, usage, register, mistakes; notebook + flashcards | browser run |
| Exercise types | multiple choice, fill-in, word order, translation (both ways), error correction, transformation, listening (TTS), pronunciation (speech recognition), reading, writing, speaking | browser run of 3 lessons |
| Feedback | correct answer, why my answer is wrong, explanation, rule, per-option notes, tip, extra example; missed items retried at the end; repeated-mistake detection with a recommended lesson | browser run |
| Gamification | XP table from the spec, progressive levels, streak + milestones + freezes, hearts, Fish Coins, 12 achievements, 3 daily quests + daily-goal bonus, shop with 21 cosmetic items | unit tests + browser run |
| Spaced repetition | new words and missed questions scheduled now → 1 → 3 → 7 → 14 → 30 days; review session | unit test + browser run |
| Profile & stats | level, XP, streak, lessons, words, accuracy, study time, 7-day XP chart, weekly report vs last week, accuracy per skill, achievements, settings (theme, level, goal, challenge mode, private ranking, reminders) | browser run |
| Persistence | guest progress survives reloads (localStorage) | browser run |
| Database | full schema with RLS, triggers, league settle / league board / friends RPCs, seed of all content | ran against a local Postgres (PGlite) |
| Build | `next build` passes, TypeScript strict, 26 tests pass, no console errors across pages | |

## Built but not yet verified live
- **Supabase sign-in, cloud sync, leagues, friends:** code and SQL are done and the SQL was tested locally, but there is no Supabase project connected yet. Needs a project, then a live test.
- **AI tutor:** route and UI are done; needs `ANTHROPIC_API_KEY` on the server. Without it the page explains what is missing.
- **Speech recognition:** works in Chrome/Edge/Safari; Firefox falls back to typing. Scoring compares recognised words, not individual phonemes.

## Remaining work
1. Connect Supabase project, apply migration + seed, test sign-up, sync across two browsers, leagues.
2. Push code to a GitHub repo and deploy on Vercel.
3. Content: 1,002 lessons left to write (hand-written, in batches spread across levels, per Jian's choice). Batch log:
   - Batch 1 (2026-12-18): A1 U1 l5–l9, A1 U2 l4–l6, l8 → 26/1,028.
   - Next: A2 U1, B1 U4 remainder, B2 U1, C1 U1, C2 U1 openers, then back to A1 U3.
4. Placement test to set the starting level automatically.
5. Offline support (service worker) for the PWA.
6. Push notifications for streak reminders when the app is closed (currently only while the app is open, after 8 p.m.).
7. Audio: optional neural TTS voices instead of the browser voice.
