-- Additive InformatikWerkstatt Level 2 migration. Existing iw_students rows untouched.
BEGIN;
CREATE SCHEMA IF NOT EXISTS iw_levels_private;
REVOKE ALL ON SCHEMA iw_levels_private FROM PUBLIC,anon,authenticated;
CREATE TABLE IF NOT EXISTS iw_levels_private.level_access(
 course_id uuid NOT NULL REFERENCES iw_private.courses(id) ON DELETE CASCADE,
 level smallint NOT NULL CHECK(level IN (1,2)), enabled boolean NOT NULL,
 PRIMARY KEY(course_id,level));
CREATE TABLE IF NOT EXISTS iw_levels_private.morse_results(
 student_id uuid PRIMARY KEY REFERENCES public.iw_students(id) ON DELETE CASCADE,
 task_no integer NOT NULL DEFAULT 0 CHECK(task_no BETWEEN 0 AND 24),
 points integer NOT NULL DEFAULT 0 CHECK(points BETWEEN 0 AND 100),
 xp integer NOT NULL DEFAULT 0 CHECK(xp BETWEEN 0 AND 240),
 attempts integer NOT NULL DEFAULT 0 CHECK(attempts BETWEEN 0 AND 2),
 errors integer NOT NULL DEFAULT 0, hints integer NOT NULL DEFAULT 0,
 hinted boolean NOT NULL DEFAULT false, streak integer NOT NULL DEFAULT 0,
 best_streak integer NOT NULL DEFAULT 0, released_grade smallint CHECK(released_grade BETWEEN 1 AND 6),
 updated_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE iw_levels_private.level_access ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_levels_private.morse_results ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON iw_levels_private.level_access,iw_levels_private.morse_results FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION iw_levels_private.level_enabled(p_course uuid,p_level integer) RETURNS boolean
LANGUAGE sql STABLE SET search_path='' AS $$
 SELECT coalesce((SELECT enabled FROM iw_levels_private.level_access WHERE course_id=p_course AND level=p_level),p_level=1)
$$;
CREATE OR REPLACE FUNCTION iw_levels_private.level_guard() RETURNS trigger LANGUAGE plpgsql SET search_path='' SECURITY DEFINER AS $$
BEGIN
 IF auth.uid() IS NOT NULL AND auth.uid()=OLD.id AND NOT iw_levels_private.level_enabled(OLD.course_id,1) THEN
 RAISE EXCEPTION 'LEVEL_LOCKED';
 END IF;
 RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS iw_level1_guard ON public.iw_students;
CREATE TRIGGER iw_level1_guard BEFORE UPDATE OF state,points,revision ON public.iw_students
 FOR EACH ROW EXECUTE FUNCTION iw_levels_private.level_guard();
CREATE OR REPLACE FUNCTION iw_levels_private.morse_encode(p_text text) RETURNS text LANGUAGE sql IMMUTABLE SET search_path='' AS $$
 SELECT string_agg(CASE WHEN ch=' ' THEN '/' ELSE
 (ARRAY['.-','-...','-.-.','-..','.','..-.','--.','....','..','.---','-.-','.-..','--','-.','---','.--.','--.-','.-.','...','-','..-','...-','.--','-..-','-.--','--..','-----','.----','..---','...--','....-','.....','-....','--...','---..','----.'])[strpos('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',ch)] END,' ' ORDER BY ord)
 FROM regexp_split_to_table(upper(p_text),'') WITH ORDINALITY AS x(ch,ord)
$$;
CREATE OR REPLACE FUNCTION iw_levels_private.morse_word(p_variant integer,p_task integer) RETURNS text LANGUAGE sql IMMUTABLE SET search_path='' AS $$
 SELECT (CASE p_task/3
 WHEN 0 THEN ARRAY['E','T','A','N','S','M','I']
 WHEN 1 THEN ARRAY['CODE','HALLO','FUNK','LICHT','NACHT','TOR','WIND']
 WHEN 2 THEN ARRAY['SOS','MUT','TOR','MORSE','FUNK','CODE','NEBEL']
 WHEN 3 THEN ARRAY['SOS','TAG','ROT','EIS','TON','MUT','HUT']
 WHEN 4 THEN ARRAY['A','T','S','N','M','I','E']
 WHEN 5 THEN ARRAY['CODE','FUNK','HALT','NORD','STOP','TOR','ECHO']
 WHEN 6 THEN ARRAY['NEBEL','FALKE','ECHO','PHANTOM','NULL','NACHT','LICHT']
 ELSE ARRAY['TOR 7','CODE 12','NORD 3','FUNK 9','SEKTOR 5','HALT 8','CODE 4'] END)[1+(p_variant+p_task%3)%7]
$$;
CREATE OR REPLACE FUNCTION iw_levels_private.morse_weight(p_task integer) RETURNS integer LANGUAGE sql IMMUTABLE SET search_path='' AS $$
 SELECT CASE WHEN p_task/3 IN (1,2,6,7) THEN 5 WHEN p_task%3=2 THEN 4 ELSE 3 END
$$;
CREATE OR REPLACE FUNCTION iw_levels_private.morse_grade(p integer) RETURNS integer LANGUAGE sql IMMUTABLE SET search_path='' AS $$
 SELECT CASE WHEN p>=90 THEN 1 WHEN p>=80 THEN 2 WHEN p>=65 THEN 3 WHEN p>=50 THEN 4 WHEN p>=25 THEN 5 ELSE 6 END
$$;
-- All privileged logic is in the non-exposed schema; public wrappers have invoker rights.
CREATE OR REPLACE FUNCTION iw_levels_private.level_session() RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students; r iw_levels_private.morse_results;
BEGIN
 IF auth.uid() IS NULL OR NOT coalesce((auth.jwt()->>'is_anonymous')::boolean,false) THEN RETURN NULL; END IF;
 SELECT * INTO s FROM public.iw_students WHERE id=auth.uid();
 IF NOT FOUND THEN RETURN NULL; END IF;
 SELECT * INTO r FROM iw_levels_private.morse_results WHERE student_id=s.id;
 RETURN jsonb_build_object('id',s.id,'name',s.name,'variant',s.variant,'revision',s.revision,'points',s.points,'state',s.state,
 'level1',iw_levels_private.level_enabled(s.course_id,1),'level2',iw_levels_private.level_enabled(s.course_id,2),
 'morse_progress',coalesce(r.task_no,0),'morse_grade',r.released_grade);
END $$;
CREATE OR REPLACE FUNCTION iw_levels_private.morse_access() RETURNS public.iw_students
LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students;
BEGIN
 IF auth.uid() IS NULL OR NOT coalesce((auth.jwt()->>'is_anonymous')::boolean,false) THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 SELECT * INTO s FROM public.iw_students WHERE id=auth.uid();
 IF NOT FOUND OR NOT iw_levels_private.level_enabled(s.course_id,2) THEN RAISE EXCEPTION 'LEVEL_LOCKED'; END IF;
 RETURN s;
END $$;
CREATE OR REPLACE FUNCTION iw_levels_private.morse_status() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students; r iw_levels_private.morse_results; w text; m integer; signal text;
BEGIN
 s:=iw_levels_private.morse_access();
 INSERT INTO iw_levels_private.morse_results(student_id) VALUES(s.id) ON CONFLICT DO NOTHING;
 SELECT * INTO r FROM iw_levels_private.morse_results WHERE student_id=s.id;
 IF r.task_no<24 THEN
 m:=r.task_no/3; w:=iw_levels_private.morse_word(s.variant,r.task_no);
 signal:=CASE WHEN m=2 THEN w WHEN m=5 THEN w||' | '||left(iw_levels_private.morse_encode(w),-1)||'?' ELSE iw_levels_private.morse_encode(w) END;
 END IF;
 RETURN jsonb_build_object('task',r.task_no,'mission',m,'signal',signal,'attempts',r.attempts,'hinted',r.hinted,'xp',r.xp,'best_streak',r.best_streak,'grade',r.released_grade,'points',CASE WHEN r.released_grade IS NOT NULL THEN r.points ELSE NULL END);
END $$;
CREATE OR REPLACE FUNCTION iw_levels_private.morse_answer(p_task integer,p_answer text,p_skip boolean DEFAULT false) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students; r iw_levels_private.morse_results; w text; expected text; a text; ok boolean; m integer;
BEGIN
 s:=iw_levels_private.morse_access();
 INSERT INTO iw_levels_private.morse_results(student_id) VALUES(s.id) ON CONFLICT DO NOTHING;
 SELECT * INTO r FROM iw_levels_private.morse_results WHERE student_id=s.id FOR UPDATE;
 IF r.task_no>=24 OR r.task_no IS DISTINCT FROM p_task THEN RAISE EXCEPTION 'TASK_CHANGED'; END IF;
 IF p_skip IS NULL OR (p_skip AND r.attempts<2) OR (NOT p_skip AND (p_answer IS NULL OR length(p_answer)>160)) THEN RAISE EXCEPTION 'INVALID_ANSWER'; END IF;
 m:=r.task_no/3;w:=iw_levels_private.morse_word(s.variant,r.task_no);
 expected:=CASE WHEN m IN (2,5) THEN iw_levels_private.morse_encode(w) ELSE w END;
 a:=upper(btrim(regexp_replace(regexp_replace(translate(coalesce(p_answer,''),'–—−·•','---..'),'[[:space:]]*/[[:space:]]*',' / ','g'),'[[:space:]]+',' ','g')));
 ok:=NOT p_skip AND a=expected;
 IF ok THEN
 UPDATE iw_levels_private.morse_results SET task_no=task_no+1,
 points=points+CASE WHEN attempts=0 THEN iw_levels_private.morse_weight(task_no) ELSE 0 END,
 xp=xp+CASE WHEN hinted OR attempts>0 THEN 5 ELSE 10 END,
 streak=CASE WHEN attempts=0 THEN streak+1 ELSE 0 END,best_streak=greatest(best_streak,CASE WHEN attempts=0 THEN streak+1 ELSE 0 END),
 attempts=0,hinted=false,updated_at=now() WHERE student_id=s.id;
 ELSIF p_skip THEN
 UPDATE iw_levels_private.morse_results SET task_no=task_no+1,attempts=0,hinted=false,streak=0,updated_at=now() WHERE student_id=s.id;
 ELSE
 UPDATE iw_levels_private.morse_results SET attempts=least(2,attempts+1),errors=errors+1,streak=0,updated_at=now() WHERE student_id=s.id;
 END IF;
 RETURN iw_levels_private.morse_status()||jsonb_build_object('correct',ok,'skipped',p_skip);
END $$;
CREATE OR REPLACE FUNCTION iw_levels_private.morse_hint(p_task integer) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students;
BEGIN
 s:=iw_levels_private.morse_access();
 UPDATE iw_levels_private.morse_results SET hinted=true,hints=hints+CASE WHEN hinted THEN 0 ELSE 1 END WHERE student_id=s.id AND task_no=p_task AND task_no<24;
 IF NOT FOUND THEN RAISE EXCEPTION 'TASK_CHANGED'; END IF;
 RETURN iw_levels_private.morse_status();
END $$;
CREATE OR REPLACE FUNCTION iw_levels_private.morse_board() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students;
BEGIN
 s:=iw_levels_private.morse_access();
 RETURN coalesce((SELECT jsonb_agg(jsonb_build_object('agent',agent,'xp',xp,'own',own) ORDER BY xp DESC,agent)
 FROM (SELECT 'Agent '||upper(substr(md5(r.student_id::text||s.course_id::text),1,6)) agent,r.xp,r.student_id=s.id own
 FROM iw_levels_private.morse_results r JOIN public.iw_students u ON u.id=r.student_id WHERE u.course_id=s.course_id AND r.xp>0
 ORDER BY r.xp DESC,agent LIMIT 5) z),'[]'::jsonb);
END $$;
CREATE OR REPLACE FUNCTION iw_levels_private.level_teacher(p_course uuid) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF auth.uid() IS NULL OR NOT iw_private.is_teacher() OR NOT EXISTS(SELECT 1 FROM iw_private.courses WHERE id=p_course AND owner=auth.uid()) THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 RETURN jsonb_build_object('level1',iw_levels_private.level_enabled(p_course,1),'level2',iw_levels_private.level_enabled(p_course,2),'students',
 coalesce((SELECT jsonb_agg(jsonb_build_object('id',s.id,'name',s.name,'level1_points',s.points,
 'level1_completed',s.state->'completed','morse_task',r.task_no,'morse_points',r.points,'morse_xp',r.xp,'errors',r.errors,'hints',r.hints,'grade',r.released_grade,
 'suggested_grade',CASE WHEN r.task_no=24 THEN iw_levels_private.morse_grade(r.points) ELSE NULL END) ORDER BY s.name,s.id)
 FROM public.iw_students s LEFT JOIN iw_levels_private.morse_results r ON r.student_id=s.id WHERE s.course_id=p_course),'[]'::jsonb));
END $$;
CREATE OR REPLACE FUNCTION iw_levels_private.level_set(p_course uuid,p_level integer,p_enabled boolean) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF auth.uid() IS NULL OR NOT iw_private.is_teacher() OR p_level NOT IN (1,2) OR p_enabled IS NULL OR NOT EXISTS(SELECT 1 FROM iw_private.courses WHERE id=p_course AND owner=auth.uid()) THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 INSERT INTO iw_levels_private.level_access(course_id,level,enabled) VALUES(p_course,p_level,p_enabled)
 ON CONFLICT(course_id,level) DO UPDATE SET enabled=excluded.enabled;
END $$;
CREATE OR REPLACE FUNCTION iw_levels_private.morse_release(p_student uuid,p_grade integer) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF auth.uid() IS NULL OR NOT iw_private.is_teacher() OR (p_grade IS NOT NULL AND p_grade NOT BETWEEN 1 AND 6) THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 UPDATE iw_levels_private.morse_results r SET released_grade=p_grade WHERE r.student_id=p_student AND r.task_no=24 AND EXISTS(
 SELECT 1 FROM public.iw_students s JOIN iw_private.courses c ON c.id=s.course_id WHERE s.id=r.student_id AND c.owner=auth.uid());
 IF NOT FOUND THEN RAISE EXCEPTION 'NOT_COMPLETED_OR_FORBIDDEN'; END IF;
END $$;
GRANT USAGE ON SCHEMA iw_levels_private TO authenticated;
REVOKE ALL ON FUNCTION iw_levels_private.level_enabled(uuid,integer),iw_levels_private.level_guard(),iw_levels_private.morse_access(),iw_levels_private.morse_encode(text),iw_levels_private.morse_word(integer,integer),iw_levels_private.morse_weight(integer),iw_levels_private.morse_grade(integer) FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION iw_levels_private.level_session(),iw_levels_private.morse_status(),iw_levels_private.morse_answer(integer,text,boolean),iw_levels_private.morse_hint(integer),iw_levels_private.morse_board(),iw_levels_private.level_teacher(uuid),iw_levels_private.level_set(uuid,integer,boolean),iw_levels_private.morse_release(uuid,integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION iw_levels_private.level_session(),iw_levels_private.morse_status(),iw_levels_private.morse_answer(integer,text,boolean),iw_levels_private.morse_hint(integer),iw_levels_private.morse_board(),iw_levels_private.level_teacher(uuid),iw_levels_private.level_set(uuid,integer,boolean),iw_levels_private.morse_release(uuid,integer) TO authenticated;
CREATE OR REPLACE FUNCTION public.iw_level_session() RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_levels_private.level_session() $$;
CREATE OR REPLACE FUNCTION public.iw_morse_status() RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_levels_private.morse_status() $$;
CREATE OR REPLACE FUNCTION public.iw_morse_answer(p_task integer,p_answer text,p_skip boolean DEFAULT false) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_levels_private.morse_answer(p_task,p_answer,p_skip) $$;
CREATE OR REPLACE FUNCTION public.iw_morse_hint(p_task integer) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_levels_private.morse_hint(p_task) $$;
CREATE OR REPLACE FUNCTION public.iw_morse_board() RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_levels_private.morse_board() $$;
CREATE OR REPLACE FUNCTION public.iw_level_teacher(p_course uuid) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_levels_private.level_teacher(p_course) $$;
CREATE OR REPLACE FUNCTION public.iw_level_set(p_course uuid,p_level integer,p_enabled boolean) RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_levels_private.level_set(p_course,p_level,p_enabled) $$;
CREATE OR REPLACE FUNCTION public.iw_morse_release(p_student uuid,p_grade integer) RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_levels_private.morse_release(p_student,p_grade) $$;
REVOKE ALL ON FUNCTION public.iw_level_session(),public.iw_morse_status(),public.iw_morse_answer(integer,text,boolean),public.iw_morse_hint(integer),public.iw_morse_board(),public.iw_level_teacher(uuid),public.iw_level_set(uuid,integer,boolean),public.iw_morse_release(uuid,integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_level_session(),public.iw_morse_status(),public.iw_morse_answer(integer,text,boolean),public.iw_morse_hint(integer),public.iw_morse_board(),public.iw_level_teacher(uuid),public.iw_level_set(uuid,integer,boolean),public.iw_morse_release(uuid,integer) TO authenticated;
COMMIT;