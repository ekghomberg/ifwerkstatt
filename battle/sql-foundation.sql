-- Battle Arena foundation, NOT a complete live multiplayer migration.
-- Safe additive draft. Execute only after the remaining live services have passed review.
BEGIN;
CREATE SCHEMA IF NOT EXISTS iw_arena_private;
REVOKE ALL ON SCHEMA iw_arena_private FROM PUBLIC,anon,authenticated;
CREATE TABLE IF NOT EXISTS iw_arena_private.settings (
 course_id uuid PRIMARY KEY REFERENCES iw_private.courses(id) ON DELETE CASCADE,
 enabled boolean NOT NULL DEFAULT false,
 pace text NOT NULL DEFAULT 'normal' CHECK(pace IN ('rare','normal','often')),
 games jsonb NOT NULL DEFAULT '["tag","slice","creature","quiz","puzzle","reflex","runner","boss"]'::jsonb,
 challenges boolean NOT NULL DEFAULT false,
 session_start timestamptz,session_end timestamptz,stop_until timestamptz,
 CHECK(NOT enabled OR (session_start IS NOT NULL AND session_end>session_start))
);
CREATE TABLE IF NOT EXISTS iw_arena_private.profiles (
 student_id uuid PRIMARY KEY REFERENCES public.iw_students(id) ON DELETE CASCADE,
 avatar smallint CHECK(avatar BETWEEN 0 AND 39),rating int NOT NULL DEFAULT 1000 CHECK(rating BETWEEN 600 AND 1600),
 wins int NOT NULL DEFAULT 0 CHECK(wins>=0),boss_wins int NOT NULL DEFAULT 0 CHECK(boss_wins>=0),
 cosmetics jsonb NOT NULL DEFAULT '[]'::jsonb,created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS iw_arena_private.matches (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),course_id uuid NOT NULL REFERENCES iw_private.courses(id) ON DELETE CASCADE,
 game text NOT NULL,seed bigint NOT NULL,starts_at timestamptz NOT NULL,expires_at timestamptz NOT NULL,
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','active','finished','cancelled')),
 CHECK(expires_at>starts_at AND expires_at<=starts_at+interval '3 minutes')
);
CREATE TABLE IF NOT EXISTS iw_arena_private.members (
 match_id uuid REFERENCES iw_arena_private.matches(id) ON DELETE CASCADE,student_id uuid REFERENCES public.iw_students(id) ON DELETE CASCADE,
 slot smallint NOT NULL,avatar smallint NOT NULL CHECK(avatar BETWEEN 0 AND 39),score int NOT NULL DEFAULT 0,
 PRIMARY KEY(match_id,student_id),UNIQUE(match_id,slot)
);
ALTER TABLE iw_arena_private.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_arena_private.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_arena_private.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_arena_private.members ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON ALL TABLES IN SCHEMA iw_arena_private FROM PUBLIC,anon,authenticated;
-- No client RPC or grants in this draft; cannot activate or read private records.
COMMIT;
