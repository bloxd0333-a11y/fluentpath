# FluentPath

한국어 화자를 위한 게임형 영어 학습 앱. 문법·어휘·발음을 자세한 한국어 설명으로 가르치고, XP·스트릭·퀘스트·리그로 매일 학습을 이어가게 합니다.

Installable web app (PWA) built with Next.js 16, React 19, Tailwind CSS 4, Supabase (Postgres + Auth) and the Claude API for the AI tutor.

## Run it

```bash
npm install
cp .env.example .env.local   # optional: fill in Supabase and Anthropic keys
npm run dev                  # http://localhost:3000
npm test                     # engine + content tests (vitest)
npm run build && npm start   # production build
```

Without any keys the app runs fully in **guest mode**: progress is saved in the browser's localStorage. Leaderboards and cross-device sync need Supabase; the AI tutor needs `ANTHROPIC_API_KEY`. Both pages say so instead of faking it.

## Connect Supabase

1. Create a Supabase project.
2. Run `supabase/migrations/0001_schema.sql`, then `supabase/seed.sql` (SQL editor or `supabase db push`).
3. Put the project URL and anon key in `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. In Auth settings, set the site URL to your deployed domain (email confirmation links use it).

After editing lesson content, regenerate the seed with `npm run seed:sql` and run it again (it upserts).

## Deploy (Vercel)

Import the repo, add the environment variables from `.env.example`, deploy. `/api/tutor` runs on the Node runtime.

## Architecture

```
src/content/        Typed teaching content (single source of truth)
  types.ts          Course / Unit / Lesson / GrammarTopic / VocabEntry / PronunciationTopic / Exercise
  grammar.ts        Grammar explanations (A–G format, Korean)
  vocabulary.ts     Vocabulary entries (IPA, collocations, usage, register, mistakes)
  pronunciation.ts  Pronunciation topics (mouth position, voicing, Korean-speaker issues, 10+ examples)
  lessons/*.ts      Lessons with 5–9 mixed exercises, each with full feedback
  starter/          level A0: 300 lessons for complete beginners
  courses.ts        CEFR A1–C2 curriculum map (10 units per level) + authored lessons
src/lib/
  grading.ts        Answer checking (contractions, Korean endings, traps, writing rubric, speech score)
  gamification.ts   XP table, levels, streaks + freezes, hearts regen, daily quests, leagues
  srs.ts            Spaced repetition (now → 1 → 3 → 7 → 14 → 30 days, wrong = reset + priority)
  progress.ts       Pure progress engine: every action returns next state + DB events
  practice.ts       Review / weak-spot / mistakes / notebook / free practice sessions
  sync.ts, store.tsx  Persistence: localStorage always; Supabase snapshot + event tables when signed in
  speech.ts         Browser text-to-speech and speech recognition
src/app/            Pages: Learn, lesson player, Practice, Shop, Leaderboard, Profile, Tutor, Notebook, Pronunciation lab, Login
src/app/api/tutor   Claude-powered tutor (chat, sentence analyzer, writing lab), streamed
supabase/           Schema (RLS on every table, league/friend RPCs) and generated seed
scripts/            Seed generator
```

Rules live in pure functions (`progress.ts`, `gamification.ts`, `srs.ts`, `grading.ts`) and are unit-tested; React components only render and dispatch.

## Art credits

- Illustrations: [Open Doodles](https://www.opendoodles.com) by Pablo Stanley, CC0 1.0 (recoloured), in `src/assets/doodles/`.
- Avatars: [Open Peeps](https://www.openpeeps.com) by Pablo Stanley, CC0 1.0, made with [DiceBear](https://www.dicebear.com), in `src/assets/avatars/`.
- Icons: [Lucide](https://lucide.dev), ISC.
- Still emoji, waiting for custom art: the animal avatars in the shop (cat, penguin, fox, owl, whale).
