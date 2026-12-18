# FluentPath — progress record

Last updated: 2026-12-18

## Decisions taken
- **Audience:** Korean-speaking learners (all explanations in Korean).
- **App type:** mobile-first installable web app (PWA) with desktop/tablet layouts. Native apps can come later from the same code (e.g. Capacitor) if needed.
- **Content:** pre-written lessons stored in code and seeded into the database, plus an AI tutor for questions, sentence analysis and writing feedback.
- **Stack:** Next.js 16 + React 19 + Tailwind 4, Supabase (Postgres, Auth, RLS), Claude API (`claude-opus-5-5`, override with `ANTHROPIC_MODEL`), browser Web Speech API for audio.
- **Hearts:** used only in unit exams and an opt-in "challenge mode"; normal lessons and all practice are heart-free. Revision returns a heart; hearts regenerate one per 30 minutes.

## Done and verified
| Area | What works | How it was checked |
|---|---|---|
| Curriculum map | A1–C2, 10 units each with Korean objectives | unit test |
| Authored lessons | A1 Unit 1 (5 lessons), A1 Unit 2 (6), B1 Unit 4 (6) = 17 lessons, 108 exercises | tests: every exercise's own answer grades correct; ids unique |
| Grammar teaching | be동사, 현재시제, 현재완료, 현재완료 vs 과거: sections A–G, 200+ Korean words, 6 examples, 3–4 mistakes, comparison table | test enforces minimums |
| Pronunciation | /r/–/l/, /f/–/p/, th: mouth position, voicing, Korean-speaker issues, stress, linking, intonation, 12 examples each; lab with stress/linking/intonation drills and free practice | browser run |
| Vocabulary | 20 entries with IPA, examples, collocations, synonyms/antonyms, usage, register, mistakes; notebook + flashcards | browser run |
| Exercise types | multiple choice, fill-in, word order, translation (both ways), error correction, transformation, listening (TTS), pronunciation (speech recognition), reading, writing, speaking | browser run of 3 lessons |
| Feedback | correct answer, why my answer is wrong, explanation, rule, per-option notes, tip, extra example; missed items retried at the end; repeated-mistake detection with a recommended lesson | browser run |
| Gamification | XP table from the spec, progressive levels, streak + milestones + freezes, hearts, Fish Coins, 12 achievements, 3 daily quests + daily-goal bonus, shop with 21 cosmetic items | unit tests + browser run |
| Spaced repetition | new words and missed questions scheduled now → 1 → 3 → 7 → 14 → 30 days; review session | unit test + browser run |
| Profile & stats | level, XP, streak, lessons, words, accuracy, study time, 7-day XP chart, weekly report vs last week, accuracy per skill, achievements, settings (theme, level, goal, challenge mode, private ranking, reminders) | browser run |
| Persistence | guest progress survives reloads (localStorage) | browser run |
| Database | full schema with RLS, triggers, league settle / league board / friends RPCs, seed of all content | ran against a local Postgres (PGlite) |
| Build | `next build` passes, TypeScript strict, 23 tests pass, no console errors across pages | |

## Built but not yet verified live
- **Supabase sign-in, cloud sync, leagues, friends:** code and SQL are done and the SQL was tested locally, but there is no Supabase project connected yet. Needs a project, then a live test.
- **AI tutor:** route and UI are done; needs `ANTHROPIC_API_KEY` on the server. Without it the page explains what is missing.
- **Speech recognition:** works in Chrome/Edge/Safari; Firefox falls back to typing. Scoring compares recognised words, not individual phonemes.

## Remaining work
1. Connect Supabase project, apply migration + seed, test sign-up, sync across two browsers, leagues.
2. Push code to a GitHub repo and deploy on Vercel.
3. Content: author the remaining units (each A1–C2 unit currently without lessons shows "준비 중"). Suggested order: finish A1 (units 3–10), then A2, then the rest of B1.
4. Placement test to set the starting level automatically.
5. Offline support (service worker) for the PWA.
6. Push notifications for streak reminders when the app is closed (currently only while the app is open, after 8 p.m.).
7. Audio: optional neural TTS voices instead of the browser voice.
