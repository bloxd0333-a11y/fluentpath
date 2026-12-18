-- FluentPath database schema (Supabase / PostgreSQL)
-- Content tables are public-read and filled by supabase/seed.sql (generated from src/content).
-- User tables are private to each user via row-level security.

-- ───────────────────────────── Content ─────────────────────────────
create table if not exists public.courses (
  level text primary key check (level in ('A1','A2','B1','B2','C1','C2')),
  name text not null,
  name_ko text not null,
  description text not null,
  sort int not null
);

create table if not exists public.units (
  id text primary key,
  level text not null references public.courses(level) on delete cascade,
  idx int not null,
  title text not null,
  title_ko text not null,
  objective text not null,
  unique (level, idx)
);

create table if not exists public.grammar_explanations (
  id text primary key,
  level text not null references public.courses(level),
  title text not null,
  title_ko text not null,
  content jsonb not null            -- concept, structure, explanation sections, examples, mistakes, comparison
);

create table if not exists public.pronunciation_topics (
  id text primary key,
  level text not null references public.courses(level),
  title text not null,
  title_ko text not null,
  content jsonb not null            -- sounds, mouth, voicing, korean difficulty, stress, linking, intonation, examples
);

create table if not exists public.vocabulary (
  id text primary key,
  word text not null,
  ko text not null,
  ipa text not null,
  pos text not null,
  level text not null references public.courses(level),
  content jsonb not null            -- examples, synonyms, antonyms, collocations, mistake, usage, register
);

create table if not exists public.lessons (
  id text primary key,
  unit_id text not null references public.units(id) on delete cascade,
  sort int not null,
  kind text not null check (kind in ('grammar','vocabulary','pronunciation','reading','listening','writing','speaking','exam')),
  title text not null,
  title_ko text not null,
  objective text not null,
  difficulty int not null check (difficulty between 1 and 5),
  pass_accuracy numeric(3,2) not null,
  grammar_topic_id text references public.grammar_explanations(id),
  pronunciation_id text references public.pronunciation_topics(id)
);

create table if not exists public.lesson_vocabulary (
  lesson_id text references public.lessons(id) on delete cascade,
  vocab_id text references public.vocabulary(id) on delete cascade,
  primary key (lesson_id, vocab_id)
);

create table if not exists public.exercises (
  id text primary key,
  lesson_id text not null references public.lessons(id) on delete cascade,
  sort int not null,
  type text not null,
  tags text[] not null default '{}',
  content jsonb not null            -- prompt, options, answers, feedback (explain, rule, tip, extra example)
);
create index if not exists exercises_lesson_idx on public.exercises(lesson_id, sort);

create table if not exists public.achievements (
  id text primary key,
  title text not null,
  title_ko text not null,
  description text not null,
  icon text not null,
  target int not null
);

create table if not exists public.shop_items (
  id text primary key,
  category text not null,
  name text not null,
  name_ko text not null,
  price int not null check (price >= 0),
  value text not null,
  description text not null
);

-- ───────────────────────────── Users ─────────────────────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Learner',
  cefr_level text not null default 'A1',
  total_xp int not null default 0,
  level int not null default 1,
  avatar text default 'avatar-fish',
  league int not null default 0 check (league between 0 and 6),
  friend_code text unique not null default upper(substr(md5(random()::text), 1, 8)),
  leaderboard_private boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Full progress snapshot (the client engine's state), for fast, consistent restore on any device.
create table if not exists public.user_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  user_id uuid references auth.users(id) on delete cascade,
  lesson_id text not null,
  attempts int not null default 0,
  completions int not null default 0,
  best_accuracy numeric(4,3) not null default 0,
  passed boolean not null default false,
  last_completed timestamptz,
  primary key (user_id, lesson_id)
);

create table if not exists public.user_answers (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  exercise_id text not null,
  lesson_id text,
  correct boolean not null,
  answer text,
  mode text not null,
  tags text[] not null default '{}',
  answered_at timestamptz not null default now()
);
create index if not exists user_answers_user_idx on public.user_answers(user_id, answered_at desc);

create table if not exists public.xp_transactions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  amount int not null,
  reason text not null,
  week date not null,               -- Monday of the learner's local week
  created_at timestamptz not null default now()
);
create index if not exists xp_week_idx on public.xp_transactions(week, user_id);

create table if not exists public.user_achievements (
  user_id uuid references auth.users(id) on delete cascade,
  achievement_id text not null,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

create table if not exists public.streaks (
  user_id uuid primary key references auth.users(id) on delete cascade,
  current int not null default 0,
  longest int not null default 0,
  last_active date,
  freezes int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.daily_quests (
  user_id uuid references auth.users(id) on delete cascade,
  day date not null,
  quest_id text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, day, quest_id)
);

create table if not exists public.learning_stats (
  user_id uuid references auth.users(id) on delete cascade,
  day date not null,
  xp int not null default 0,
  seconds int not null default 0,
  lessons int not null default 0,
  correct int not null default 0,
  total int not null default 0,
  primary key (user_id, day)
);

create table if not exists public.srs_items (
  user_id uuid references auth.users(id) on delete cascade,
  key text not null,                -- 'vocab:<id>' or 'ex:<exerciseId>'
  stage int not null,
  due_at timestamptz not null,
  lapses int not null default 0,
  reviews int not null default 0,
  last_reviewed timestamptz,
  primary key (user_id, key)
);

create table if not exists public.purchases (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  item_id text not null,
  price int not null,
  purchased_at timestamptz not null default now()
);

create table if not exists public.friendships (
  user_id uuid references auth.users(id) on delete cascade,
  friend_id uuid references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, friend_id),
  check (user_id <> friend_id)
);

-- Who competed in which league each week (written when a user first earns XP that week).
create table if not exists public.league_members (
  week date not null,
  user_id uuid references auth.users(id) on delete cascade,
  league int not null,
  result text check (result in ('promoted','demoted','stayed')),
  primary key (week, user_id)
);

-- ───────────────────────────── Triggers ─────────────────────────────
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id) values (new.id) on conflict do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.join_league_week() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.league_members (week, user_id, league)
  select new.week, new.user_id, p.league from public.profiles p where p.id = new.user_id
  on conflict do nothing;
  return new;
end $$;

drop trigger if exists on_xp_inserted on public.xp_transactions;
create trigger on_xp_inserted after insert on public.xp_transactions
  for each row execute function public.join_league_week();

-- ───────────────────────────── Row-level security ─────────────────────────────
do $$
declare t text;
begin
  foreach t in array array['courses','units','grammar_explanations','pronunciation_topics','vocabulary','lessons','lesson_vocabulary','exercises','achievements','shop_items'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "public read" on public.%I', t);
    execute format('create policy "public read" on public.%I for select using (true)', t);
  end loop;

  foreach t in array array['user_state','lesson_progress','user_answers','xp_transactions','user_achievements','streaks','daily_quests','learning_stats','srs_items','purchases'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "own rows" on public.%I', t);
    execute format('create policy "own rows" on public.%I for all using (auth.uid() = user_id) with check (auth.uid() = user_id)', t);
  end loop;
end $$;

alter table public.profiles enable row level security;
drop policy if exists "own profile read" on public.profiles;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

alter table public.friendships enable row level security;
drop policy if exists "own friendships" on public.friendships;
create policy "own friendships" on public.friendships for select using (auth.uid() = user_id);

alter table public.league_members enable row level security;
drop policy if exists "own league rows" on public.league_members;
create policy "own league rows" on public.league_members for select using (auth.uid() = user_id);

-- League is changed only by settle_league(); stop clients from editing it directly.
create or replace function public.protect_league() returns trigger
language plpgsql as $$
begin
  if current_setting('fluentpath.settling', true) is distinct from 'on' then
    new.league := old.league;
    new.friend_code := old.friend_code;
    new.total_xp := greatest(new.total_xp, 0);
  end if;
  return new;
end $$;
drop trigger if exists profiles_protect on public.profiles;
create trigger profiles_protect before update on public.profiles
  for each row execute function public.protect_league();

-- ───────────────────────────── Leaderboard RPCs ─────────────────────────────
-- Close the previous week for the caller: rank within (week, league) by that week's XP.
create or replace function public.settle_league(p_week date) returns text
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  prev record;
  my_rank int;
  cohort int;
  res text;
begin
  if me is null then raise exception 'not_authenticated'; end if;
  select * into prev from league_members
    where user_id = me and week < p_week and result is null
    order by week desc limit 1;
  if not found then return null; end if;

  with scores as (
    select lm.user_id, coalesce(sum(x.amount), 0) as xp
    from league_members lm
    left join xp_transactions x on x.user_id = lm.user_id and x.week = lm.week
    where lm.week = prev.week and lm.league = prev.league
    group by lm.user_id
  ), ranked as (
    select user_id, xp, rank() over (order by xp desc) as r, count(*) over () as n from scores
  )
  select r, n into my_rank, cohort from ranked where user_id = me;

  res := case
    when my_rank <= 5 and prev.league < 6 then 'promoted'
    when cohort > 8 and my_rank > cohort - 3 and prev.league > 0 then 'demoted'
    else 'stayed' end;

  -- Older unsettled weeks are closed as 'stayed'.
  update league_members set result = 'stayed' where user_id = me and week < prev.week and result is null;
  update league_members set result = res where user_id = me and week = prev.week;
  perform set_config('fluentpath.settling', 'on', true);
  update profiles set league = least(6, greatest(0, prev.league + case res when 'promoted' then 1 when 'demoted' then -1 else 0 end))
    where id = me;
  perform set_config('fluentpath.settling', 'off', true);
  return res;
end $$;

create or replace function public.league_board(p_week date) returns json
language sql security definer set search_path = public as $$
  with me as (select * from profiles where id = auth.uid()),
  scores as (
    select p.id as user_id, p.display_name, p.avatar,
           coalesce((select sum(amount) from xp_transactions x where x.user_id = p.id and x.week = p_week), 0)::int as xp
    from profiles p, me
    where p.league = me.league and (not p.leaderboard_private or p.id = me.id)
  ),
  top as (
    select * from scores where xp > 0 or user_id = auth.uid() order by xp desc, display_name limit 30
  )
  select json_build_object(
    'league', (select league from me),
    'friend_code', (select friend_code from me),
    'last_result', (select result from league_members where user_id = auth.uid() and result is not null order by week desc limit 1),
    'rows', coalesce((select json_agg(json_build_object('user_id', user_id, 'display_name', display_name, 'avatar', avatar, 'xp', xp, 'is_me', user_id = auth.uid()) order by xp desc, display_name) from top), '[]'::json)
  );
$$;

create or replace function public.friends_board(p_week date) returns json
language sql security definer set search_path = public as $$
  select coalesce(json_agg(r order by (r->>'xp')::int desc), '[]'::json) from (
    select json_build_object(
      'user_id', p.id, 'display_name', p.display_name, 'avatar', p.avatar, 'is_me', p.id = auth.uid(),
      'xp', coalesce((select sum(amount) from xp_transactions x where x.user_id = p.id and x.week = p_week), 0)::int
    ) as r
    from profiles p
    where p.id = auth.uid() or p.id in (select friend_id from friendships where user_id = auth.uid())
  ) s;
$$;

create or replace function public.add_friend(code text) returns void
language plpgsql security definer set search_path = public as $$
declare other uuid;
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;
  select id into other from profiles where friend_code = upper(code);
  if other is null or other = auth.uid() then raise exception 'not_found'; end if;
  insert into friendships (user_id, friend_id) values (auth.uid(), other), (other, auth.uid()) on conflict do nothing;
end $$;

revoke all on function public.settle_league(date), public.league_board(date), public.friends_board(date), public.add_friend(text) from public, anon;
grant execute on function public.settle_league(date), public.league_board(date), public.friends_board(date), public.add_friend(text) to authenticated;
