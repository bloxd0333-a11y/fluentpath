-- Makes cloud sync safe to retry and to use from several devices, and tightens access.

-- Which sync writes are already contained in the snapshot. A client whose reply got lost
-- looks itself up here instead of adding the same progress twice.
alter table public.user_state add column if not exists sync_ids text[] not null default '{}';

-- Event rows are re-sent after a failed sync: identical events must be stored once.
create unique index if not exists xp_transactions_once on public.xp_transactions (user_id, created_at, reason);
create unique index if not exists user_answers_once on public.user_answers (user_id, exercise_id, answered_at);
create unique index if not exists purchases_once on public.purchases (user_id, item_id, purchased_at);

-- The largest single award in the app is 110 XP (perfect unit exam).
alter table public.xp_transactions drop constraint if exists xp_amount_range;
alter table public.xp_transactions add constraint xp_amount_range check (amount between 1 and 200);
-- Names are shown to other learners.
alter table public.profiles drop constraint if exists display_name_length;
alter table public.profiles add constraint display_name_length check (char_length(display_name) between 1 and 40);

create index if not exists friendships_friend_idx on public.friendships (friend_id);
create index if not exists league_members_user_idx on public.league_members (user_id);

-- Evaluate auth.uid() once per query, and only for signed-in users.
do $$
declare t text;
begin
  foreach t in array array['user_state','lesson_progress','user_answers','xp_transactions','user_achievements','streaks','daily_quests','learning_stats','srs_items','purchases'] loop
    execute format('drop policy if exists "own rows" on public.%I', t);
    execute format('create policy "own rows" on public.%I for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)', t);
  end loop;
end $$;
drop policy if exists "own profile read" on public.profiles;
create policy "own profile read" on public.profiles for select to authenticated using ((select auth.uid()) = id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
drop policy if exists "own friendships" on public.friendships;
create policy "own friendships" on public.friendships for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "own league rows" on public.league_members;
create policy "own league rows" on public.league_members for select to authenticated using ((select auth.uid()) = user_id);

-- Table privileges, stated explicitly: newer Supabase projects grant none by default.
revoke all on all tables in schema public from anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on public.courses, public.units, public.grammar_explanations, public.pronunciation_topics, public.vocabulary,
  public.lessons, public.lesson_vocabulary, public.exercises, public.achievements, public.shop_items to anon, authenticated;
grant select, insert, update on public.user_state, public.lesson_progress, public.user_answers, public.xp_transactions,
  public.user_achievements, public.streaks, public.daily_quests, public.learning_stats, public.srs_items, public.purchases to authenticated;
grant select, update on public.profiles to authenticated;
grant select on public.friendships, public.league_members to authenticated;

-- Trigger functions are not an API.
alter function public.protect_league() set search_path = public;
revoke all on function public.handle_new_user(), public.join_league_week(), public.protect_league() from public, anon, authenticated;
