-- EKGHo InformatikWerkstatt, Modul Winkeralphabet v1.0
-- Ergänzt das vorhandene Supabase-Projekt; es werden keine tw_*-Tabellen verändert.
-- Voraussetzung: tw_private.is_teacher() aus TechnikWerkstatt und aktivierte anonyme Anmeldung.
-- Alle Funktionen nutzen feste search_path, Schematrennung und serverseitige Lehrkräfteprüfung.
BEGIN;
CREATE SCHEMA IF NOT EXISTS iw_private;
REVOKE ALL ON SCHEMA iw_private FROM PUBLIC, anon, authenticated;

CREATE TABLE IF NOT EXISTS iw_private.courses(
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner uuid NOT NULL REFERENCES auth.users(id),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 100),
  code text NOT NULL UNIQUE CHECK (char_length(code) BETWEEN 5 AND 12),
  is_open boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS iw_private.attempts(
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  window_start timestamptz NOT NULL DEFAULT now(),
  n integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.iw_students(
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  course_id uuid NOT NULL REFERENCES iw_private.courses(id) ON DELETE CASCADE,
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 40),
  state jsonb NOT NULL DEFAULT '{}'::jsonb,
  variant smallint NOT NULL DEFAULT 0 CHECK (variant BETWEEN 0 AND 3),
  revision integer NOT NULL DEFAULT 0,
  points integer NOT NULL DEFAULT 0 CHECK (points BETWEEN 0 AND 100),
  teacher_practical integer CHECK (teacher_practical BETWEEN 0 AND 20),
  teacher_note text CHECK (char_length(teacher_note) <= 2000),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS iw_students_course_idx ON public.iw_students(course_id);
ALTER TABLE public.iw_students ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.iw_students FROM PUBLIC, anon, authenticated;
-- Kein direktes SELECT/UPDATE/INSERT für Schüler: Zugriff nur über geprüfte RPCs.

-- Fuenfstellige, zufaellige Kurscodes aus 32 gut unterscheidbaren Zeichen.
CREATE OR REPLACE FUNCTION iw_private.new_code() RETURNS text
LANGUAGE sql VOLATILE SET search_path = ''
AS $$ SELECT string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
            1 + (get_byte(uuid_send(gen_random_uuid()),g.i) % 32),1),'')
       FROM generate_series(0,4) AS g(i); $$;

CREATE OR REPLACE FUNCTION iw_private.is_teacher() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$ SELECT tw_private.is_teacher(); $$;

CREATE OR REPLACE FUNCTION iw_private.pose(c text) RETURNS text
LANGUAGE sql IMMUTABLE SET search_path = ''
AS $$ SELECT CASE upper(c)
 WHEN 'A' THEN 'S+SW' WHEN 'B' THEN 'S+W' WHEN 'C' THEN 'NW+S' WHEN 'D' THEN 'N+S'
 WHEN 'E' THEN 'NE+S' WHEN 'F' THEN 'E+S' WHEN 'G' THEN 'S+SE' WHEN 'H' THEN 'SW+W'
 WHEN 'I' THEN 'NW+SW' WHEN 'J' THEN 'E+N' WHEN 'K' THEN 'N+SW' WHEN 'L' THEN 'NE+SW'
 WHEN 'M' THEN 'E+SW' WHEN 'N' THEN 'SE+SW' WHEN 'O' THEN 'NW+W' WHEN 'P' THEN 'N+W'
 WHEN 'Q' THEN 'NE+W' WHEN 'R' THEN 'E+W' WHEN 'S' THEN 'SE+W' WHEN 'T' THEN 'N+NW'
 WHEN 'U' THEN 'NE+NW' WHEN 'V' THEN 'N+SE' WHEN 'W' THEN 'E+NE' WHEN 'X' THEN 'NE+SE'
 WHEN 'Y' THEN 'E+NW' WHEN 'Z' THEN 'E+SE' ELSE null END; $$;

CREATE OR REPLACE FUNCTION iw_private.points(s jsonb, v integer) RETURNS integer
LANGUAGE plpgsql IMMUTABLE SET search_path = ''
AS $$
DECLARE p integer := 0; chars text[]; words text[] := array['HALLO','CODE','SCHULE'];
        solutions text[]; ch text; w text; i integer; j integer; submitted jsonb; valid boolean;
BEGIN
 IF s#>>'{m2,q1}'='b' THEN p:=p+5; END IF;
 IF s#>>'{m2,q2}'='nein' THEN p:=p+5; END IF;
 IF s#>>'{m2,q3}'='regel' THEN p:=p+5; END IF;
 chars:=CASE v WHEN 0 THEN array['A','R','K','T'] WHEN 1 THEN array['B','E','M','U'] WHEN 2 THEN array['C','G','L','S'] ELSE array['D','H','O','V'] END;
 FOREACH ch IN ARRAY chars LOOP
  IF (s->'m3'->'submitted'->>ch)=iw_private.pose(ch) AND coalesce(s->'m3'->'assisted'->>ch,'false')<>'true' THEN p:=p+5; END IF;
 END LOOP;
 FOREACH w IN ARRAY words LOOP
  submitted:=s->'m4'->'submitted'->w;
  valid:=false;
  IF jsonb_typeof(submitted)='array' AND jsonb_array_length(submitted)=char_length(w) THEN
    valid:=true;
    FOR j IN 1..char_length(w) LOOP
      IF submitted->>(j-1) IS DISTINCT FROM iw_private.pose(substr(w,j,1)) THEN valid:=false; EXIT; END IF;
    END LOOP;
  END IF;
  IF valid AND coalesce(s->'m4'->'assisted'->>w,'false')<>'true' THEN p:=p+10; END IF;
 END LOOP;
 solutions:=CASE v WHEN 0 THEN array['BOOT','WIND','FLAGGE'] WHEN 1 THEN array['CODE','SEGEL','HAFEN'] WHEN 2 THEN array['MAST','KARTE','SIGNAL'] ELSE array['FUNK','SONNE','SCHIFFE'] END;
 FOR i IN 1..3 LOOP
  IF upper(btrim(coalesce(s->'m6'->'answers'->>('w'||i),'')))=solutions[i]
    AND coalesce(s->'m6'->'assisted'->>('w'||i),'false')<>'true' THEN
   p:=p+CASE i WHEN 3 THEN 15 ELSE 10 END;
  END IF;
 END LOOP;
 RETURN least(100,greatest(0,p));
END; $$;

-- Gesicherte Kursteilnahme: Code wird ausschließlich in nicht exponierter Tabelle geprüft.
CREATE OR REPLACE FUNCTION public.iw_join(p_name text,p_code text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE cid uuid; r public.iw_students; tries integer;
BEGIN
 IF auth.uid() IS NULL OR NOT coalesce((auth.jwt()->>'is_anonymous')::boolean,false) THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 IF p_name IS NULL OR char_length(btrim(p_name)) NOT BETWEEN 1 AND 40 OR p_code IS NULL OR char_length(p_code)>32 THEN RETURN NULL; END IF;
 INSERT INTO iw_private.attempts AS a(id,window_start,n) VALUES(auth.uid(),now(),1)
 ON CONFLICT(id) DO UPDATE SET n=CASE WHEN a.window_start<now()-interval '10 minutes' THEN 1 ELSE a.n+1 END,
 window_start=CASE WHEN a.window_start<now()-interval '10 minutes' THEN now() ELSE a.window_start END RETURNING n INTO tries;
 IF tries>8 THEN RETURN NULL; END IF;
 SELECT id INTO cid FROM iw_private.courses WHERE code=upper(btrim(p_code)) AND is_open;
 IF cid IS NULL THEN RETURN NULL; END IF;
 SELECT * INTO r FROM public.iw_students WHERE id=auth.uid();
 IF FOUND AND r.course_id<>cid THEN RAISE EXCEPTION 'IW_ALREADY_ENROLLED'; END IF;
 IF NOT FOUND THEN
   INSERT INTO public.iw_students(id,course_id,name,state,variant)
   VALUES(auth.uid(),cid,btrim(p_name),'{}'::jsonb,floor(random()*4)::int)
   RETURNING * INTO r;
 END IF;
 RETURN jsonb_build_object('id',r.id,'name',r.name,'variant',r.variant,'revision',r.revision,'points',r.points,'state',r.state);
END; $$;

CREATE OR REPLACE FUNCTION public.iw_save(p_state jsonb,p_revision integer) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE r public.iw_students; newrev integer; newpoints integer;
BEGIN
 IF auth.uid() IS NULL OR NOT coalesce((auth.jwt()->>'is_anonymous')::boolean,false) THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 SELECT * INTO r FROM public.iw_students WHERE id=auth.uid() FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'IW_NOT_JOINED'; END IF;
 IF p_state IS NULL OR jsonb_typeof(p_state)<>'object' OR length(p_state::text)>26000 THEN RAISE EXCEPTION 'IW_BAD_STATE'; END IF;
 IF jsonb_typeof(p_state->'completed')<>'array' OR jsonb_array_length(p_state->'completed')<>6 THEN RAISE EXCEPTION 'IW_BAD_STATE'; END IF;
 IF p_revision IS DISTINCT FROM r.revision THEN RAISE EXCEPTION 'IW_REVISION_CONFLICT'; END IF;
 newpoints:=iw_private.points(p_state,r.variant);
 UPDATE public.iw_students SET state=p_state,revision=revision+1,points=newpoints,updated_at=now()
 WHERE id=auth.uid() RETURNING revision INTO newrev;
 RETURN jsonb_build_object('revision',newrev,'points',newpoints);
END; $$;

CREATE OR REPLACE FUNCTION public.iw_teacher_courses() RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = ''
AS $$ BEGIN
 IF NOT iw_private.is_teacher() THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 RETURN coalesce((SELECT jsonb_agg(to_jsonb(c) ORDER BY c.title,c.created_at)
   FROM iw_private.courses c WHERE c.owner=auth.uid()),'[]'::jsonb);
END; $$;

CREATE OR REPLACE FUNCTION public.iw_teacher_create(p_title text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE c iw_private.courses; newcode text; tries integer:=0;
BEGIN
 IF NOT iw_private.is_teacher() THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 IF char_length(btrim(coalesce(p_title,''))) NOT BETWEEN 1 AND 100 THEN RAISE EXCEPTION 'IW_BAD_TITLE'; END IF;
 LOOP
   tries:=tries+1;IF tries>10 THEN RAISE EXCEPTION 'IW_CODE_COLLISION'; END IF;
   newcode:=iw_private.new_code();
   EXIT WHEN NOT EXISTS(SELECT 1 FROM iw_private.courses WHERE code=newcode);
 END LOOP;
 INSERT INTO iw_private.courses(owner,title,code) VALUES(auth.uid(),btrim(p_title),newcode) RETURNING * INTO c;
 RETURN to_jsonb(c);
END; $$;

CREATE OR REPLACE FUNCTION public.iw_teacher_students(p_course uuid) RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = ''
AS $$ BEGIN
 IF NOT iw_private.is_teacher() OR NOT EXISTS(SELECT 1 FROM iw_private.courses WHERE id=p_course AND owner=auth.uid()) THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 RETURN coalesce((SELECT jsonb_agg(to_jsonb(s) ORDER BY s.name,s.id)
 FROM public.iw_students s WHERE s.course_id=p_course),'[]'::jsonb);
END; $$;

CREATE OR REPLACE FUNCTION public.iw_teacher_score(p_student uuid,p_practical integer,p_note text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$ BEGIN
 IF NOT iw_private.is_teacher() THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 IF p_practical IS NOT NULL AND p_practical NOT BETWEEN 0 AND 20 THEN RAISE EXCEPTION 'IW_BAD_SCORE'; END IF;
 IF char_length(coalesce(p_note,''))>2000 THEN RAISE EXCEPTION 'IW_BAD_NOTE'; END IF;
 UPDATE public.iw_students s SET teacher_practical=p_practical,teacher_note=p_note
 WHERE s.id=p_student AND EXISTS(SELECT 1 FROM iw_private.courses c WHERE c.id=s.course_id AND c.owner=auth.uid());
 IF NOT FOUND THEN RAISE EXCEPTION 'IW_NOT_FOUND'; END IF;
END; $$;

CREATE OR REPLACE FUNCTION public.iw_teacher_set_open(p_course uuid,p_open boolean) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$ BEGIN
 IF NOT iw_private.is_teacher() THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 UPDATE iw_private.courses SET is_open=p_open WHERE id=p_course AND owner=auth.uid();
 IF NOT FOUND THEN RAISE EXCEPTION 'IW_NOT_FOUND'; END IF;
END; $$;

CREATE OR REPLACE FUNCTION public.iw_teacher_rotate(p_course uuid) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$ BEGIN
 IF NOT iw_private.is_teacher() THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 UPDATE iw_private.courses SET code=iw_private.new_code()
 WHERE id=p_course AND owner=auth.uid();
 IF NOT FOUND THEN RAISE EXCEPTION 'IW_NOT_FOUND'; END IF;
END; $$;

-- Standardmäßig sind Funktionen public-executable: explizit nur für Authentifizierte freigeben.
REVOKE ALL ON FUNCTION public.iw_join(text,text) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.iw_save(jsonb,integer) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.iw_teacher_courses() FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.iw_teacher_create(text) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.iw_teacher_students(uuid) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.iw_teacher_score(uuid,integer,text) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.iw_teacher_set_open(uuid,boolean) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.iw_teacher_rotate(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.iw_join(text,text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.iw_save(jsonb,integer) TO authenticated;
GRANT EXECUTE ON FUNCTION public.iw_teacher_courses() TO authenticated;
GRANT EXECUTE ON FUNCTION public.iw_teacher_create(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.iw_teacher_students(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.iw_teacher_score(uuid,integer,text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.iw_teacher_set_open(uuid,boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.iw_teacher_rotate(uuid) TO authenticated;
COMMIT;