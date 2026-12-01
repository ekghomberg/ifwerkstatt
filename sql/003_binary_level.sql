BEGIN;
CREATE SCHEMA IF NOT EXISTS iw_binary_private;
REVOKE ALL ON SCHEMA iw_binary_private FROM PUBLIC,anon,authenticated;
GRANT USAGE ON SCHEMA iw_binary_private TO authenticated;
CREATE TABLE iw_binary_private.access(course_id uuid PRIMARY KEY REFERENCES iw_private.courses(id) ON DELETE CASCADE, enabled boolean NOT NULL DEFAULT false);
CREATE TABLE iw_binary_private.results(
 student_id uuid PRIMARY KEY REFERENCES public.iw_students(id) ON DELETE CASCADE,
 seed integer NOT NULL DEFAULT floor(random()*100000)::integer,
 task integer NOT NULL DEFAULT 0 CHECK(task BETWEEN 0 AND 12),
 errors integer NOT NULL DEFAULT 0,
 practical1 boolean NOT NULL DEFAULT false, practical2 boolean NOT NULL DEFAULT false,
 check_started boolean NOT NULL DEFAULT false,
 check_task integer NOT NULL DEFAULT 0 CHECK(check_task BETWEEN 0 AND 10),
 check_points integer NOT NULL DEFAULT 0 CHECK(check_points BETWEEN 0 AND 20),
 released_grade integer CHECK(released_grade BETWEEN 1 AND 6),
 updated_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE iw_binary_private.access ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_binary_private.results ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON iw_binary_private.access,iw_binary_private.results FROM PUBLIC,anon,authenticated;
CREATE FUNCTION iw_binary_private.enabled(c uuid) RETURNS boolean LANGUAGE sql STABLE SET search_path='' AS $$ SELECT coalesce((SELECT enabled FROM iw_binary_private.access WHERE course_id=c),false) $$;
CREATE FUNCTION iw_binary_private.student() RETURNS public.iw_students LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students;
BEGIN
 IF auth.uid() IS NULL OR NOT coalesce((auth.jwt()->>'is_anonymous')::boolean,false) THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 SELECT * INTO s FROM public.iw_students WHERE id=auth.uid();
 IF NOT FOUND THEN RAISE EXCEPTION 'IW_NOT_JOINED'; END IF;
 RETURN s;
END $$;
CREATE FUNCTION iw_binary_private.bits(n integer,w integer) RETURNS text LANGUAGE sql IMMUTABLE SET search_path='' AS $$ SELECT right(n::bit(32)::text,w) $$;
CREATE FUNCTION iw_binary_private.question(seed integer,t integer,exam boolean) RETURNS jsonb LANGUAGE plpgsql IMMUTABLE SET search_path='' AS $$
DECLARE n integer; w integer:=5; mode text; prompt text; shown text; answer text;
BEGIN
 IF exam THEN
 n:=1+mod(seed+7*t,31);
 IF t<2 THEN mode:='state'; n:=mod(seed+t,2);prompt:=CASE WHEN n=1 THEN 'Die Lampe ist an. Welches Bit passt?' ELSE 'Die Lampe ist aus. Welches Bit passt?' END;answer:=n::text;
 ELSIF t<4 THEN mode:='weight';n:=(1<<mod(seed+t,5));prompt:='Welchen Wert hat die markierte Energiezelle?';shown:=iw_binary_private.bits(n,5);answer:=n::text;
 ELSIF t<7 THEN mode:='read';prompt:='Welche Dezimalzahl ist das?';shown:=iw_binary_private.bits(n,5);answer:=n::text;
 ELSE mode:='write';prompt:='Stelle diese Zahl mit fünf Bits dar.';shown:=n::text;answer:=iw_binary_private.bits(n,5);END IF;
 ELSE
 n:=1+mod(seed+7*t,31);
 IF t<3 THEN mode:='state';n:=mod(seed+t,2);prompt:=CASE WHEN n=1 THEN 'Schalte das Licht ein. Welches Bit sendest du?' ELSE 'Schalte das Licht aus. Welches Bit sendest du?' END;answer:=n::text;
 ELSIF t<6 THEN mode:='energy';prompt:='Aktiviere genau so viele Energieeinheiten.';shown:=n::text;answer:=iw_binary_private.bits(n,5);
 ELSIF t<9 THEN mode:='read';prompt:='Der Bordcomputer sendet eine Zahl. Übersetze sie.';shown:=iw_binary_private.bits(n,5);answer:=n::text;
 ELSE mode:='write';prompt:='Sende die angezeigte Zahl als fünf Bits.';shown:=n::text;answer:=iw_binary_private.bits(n,5);END IF;
 END IF;
 RETURN jsonb_build_object('mode',mode,'prompt',prompt,'shown',shown,'answer',answer,'width',w);
END $$;
CREATE FUNCTION iw_binary_private.grade(p integer) RETURNS integer LANGUAGE sql IMMUTABLE SET search_path='' AS $$ SELECT CASE WHEN p>=18 THEN 1 WHEN p>=16 THEN 2 WHEN p>=13 THEN 3 WHEN p>=10 THEN 4 WHEN p>=5 THEN 5 ELSE 6 END $$;
CREATE FUNCTION iw_binary_private.info() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students; r iw_binary_private.results;
BEGIN
 s:=iw_binary_private.student(); SELECT * INTO r FROM iw_binary_private.results WHERE student_id=s.id;
 RETURN jsonb_build_object('enabled',iw_binary_private.enabled(s.course_id),'task',coalesce(r.task,0),'practical1',coalesce(r.practical1,false),'practical2',coalesce(r.practical2,false),'check_task',coalesce(r.check_task,0),'grade',r.released_grade);
END $$;
CREATE FUNCTION iw_binary_private.status() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students; r iw_binary_private.results; waiting integer:=0; q jsonb;
BEGIN
 s:=iw_binary_private.student(); IF NOT iw_binary_private.enabled(s.course_id) THEN RAISE EXCEPTION 'LEVEL_LOCKED';END IF;
 INSERT INTO iw_binary_private.results(student_id) VALUES(s.id) ON CONFLICT DO NOTHING;
 SELECT * INTO r FROM iw_binary_private.results WHERE student_id=s.id;
 IF r.task=6 AND NOT r.practical1 THEN waiting:=1;ELSIF r.task=12 AND NOT r.practical2 THEN waiting:=2;END IF;
 IF waiting=0 THEN
 IF r.task<12 THEN q:=iw_binary_private.question(r.seed,r.task,false)-'answer';
 ELSIF r.check_started AND r.check_task<10 THEN q:=iw_binary_private.question(r.seed,r.check_task,true)-'answer'; END IF;
 END IF;
 RETURN jsonb_build_object('task',r.task,'waiting',waiting,'practical1',r.practical1,'practical2',r.practical2,'check_started',r.check_started,'check_task',r.check_task,'grade',r.released_grade,'points',CASE WHEN r.released_grade IS NOT NULL THEN r.check_points ELSE NULL END,'question',q);
END $$;
CREATE FUNCTION iw_binary_private.submit(p_task integer,p_answer text,p_exam boolean) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students; r iw_binary_private.results; q jsonb; ok boolean; a text;
BEGIN
 s:=iw_binary_private.student();IF NOT iw_binary_private.enabled(s.course_id) THEN RAISE EXCEPTION 'LEVEL_LOCKED';END IF;
 IF p_task IS NULL OR p_exam IS NULL OR p_answer IS NULL OR length(p_answer)>30 THEN RAISE EXCEPTION 'INVALID_ANSWER';END IF;
 SELECT * INTO r FROM iw_binary_private.results WHERE student_id=s.id FOR UPDATE;
 IF NOT FOUND OR (r.task=6 AND NOT r.practical1) OR (r.task=12 AND NOT r.practical2) THEN RAISE EXCEPTION 'WAIT_FOR_CONTROL';END IF;
 IF p_exam THEN
 IF NOT r.check_started OR r.task<>12 OR r.check_task>=10 OR p_task<>r.check_task THEN RAISE EXCEPTION 'TASK_CHANGED';END IF;
 ELSE
 IF r.task>=12 OR p_task<>r.task THEN RAISE EXCEPTION 'TASK_CHANGED';END IF;
 END IF;
 q:=iw_binary_private.question(r.seed,p_task,p_exam);a:=btrim(p_answer);
 IF q->>'mode' IN ('read','weight') THEN
 IF a !~ '^[0-9]{1,4}$' THEN RAISE EXCEPTION 'INVALID_ANSWER';END IF;
 ok:=a::integer=(q->>'answer')::integer;
 ELSE
 IF a !~ '^[01]+$' OR length(a)<>length(q->>'answer') THEN RAISE EXCEPTION 'INVALID_ANSWER';END IF;
 ok:=a=q->>'answer';
 END IF;
 IF p_exam THEN
 UPDATE iw_binary_private.results SET check_task=check_task+1,check_points=check_points+CASE WHEN ok THEN 2 ELSE 0 END,updated_at=now() WHERE student_id=s.id;
 RETURN iw_binary_private.status();
 ELSE
 UPDATE iw_binary_private.results SET task=task+CASE WHEN ok THEN 1 ELSE 0 END,errors=errors+CASE WHEN ok THEN 0 ELSE 1 END,updated_at=now() WHERE student_id=s.id;
 RETURN iw_binary_private.status()||jsonb_build_object('correct',ok);
 END IF;
END $$;
CREATE FUNCTION iw_binary_private.start_check() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students;
BEGIN
 s:=iw_binary_private.student();IF NOT iw_binary_private.enabled(s.course_id) THEN RAISE EXCEPTION 'LEVEL_LOCKED';END IF;
 UPDATE iw_binary_private.results SET check_started=true,updated_at=now() WHERE student_id=s.id AND task=12 AND practical1 AND practical2;
 IF NOT FOUND THEN RAISE EXCEPTION 'NOT_READY'; END IF;
 RETURN iw_binary_private.status();
END $$;
CREATE FUNCTION iw_binary_private.teacher_guard(c uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF auth.uid() IS NULL OR NOT iw_private.is_teacher() OR NOT EXISTS(SELECT 1 FROM iw_private.courses WHERE id=c AND owner=auth.uid()) THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
END $$;
CREATE FUNCTION iw_binary_private.teacher(c uuid) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 PERFORM iw_binary_private.teacher_guard(c);
 RETURN jsonb_build_object('enabled',iw_binary_private.enabled(c),'students',coalesce((SELECT jsonb_agg(jsonb_build_object('id',s.id,'name',s.name,'task',r.task,'errors',r.errors,'practical1',r.practical1,'practical2',r.practical2,'check_started',r.check_started,'check_task',r.check_task,'points',CASE WHEN r.check_task=10 THEN r.check_points ELSE NULL END,'suggested',CASE WHEN r.check_task=10 THEN iw_binary_private.grade(r.check_points) ELSE NULL END,'grade',r.released_grade) ORDER BY s.name,s.id) FROM public.iw_students s LEFT JOIN iw_binary_private.results r ON r.student_id=s.id WHERE s.course_id=c),'[]'::jsonb));
END $$;
CREATE FUNCTION iw_binary_private.set_enabled(c uuid,v boolean) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN PERFORM iw_binary_private.teacher_guard(c);IF v IS NULL THEN RAISE EXCEPTION 'INVALID';END IF;INSERT INTO iw_binary_private.access VALUES(c,v) ON CONFLICT(course_id) DO UPDATE SET enabled=excluded.enabled;END $$;
CREATE FUNCTION iw_binary_private.control(p_student uuid,p_station integer) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE c uuid;
BEGIN
 SELECT course_id INTO c FROM public.iw_students WHERE id=p_student;PERFORM iw_binary_private.teacher_guard(c);
 IF p_station=2 THEN UPDATE iw_binary_private.results SET practical1=true,updated_at=now() WHERE student_id=p_student AND task>=6;
 ELSIF p_station=4 THEN UPDATE iw_binary_private.results SET practical2=true,updated_at=now() WHERE student_id=p_student AND task=12 AND practical1;
 ELSE RAISE EXCEPTION 'INVALID_STATION';END IF;
 IF NOT FOUND THEN RAISE EXCEPTION 'NOT_READY';END IF;
END $$;
CREATE FUNCTION iw_binary_private.release(p_student uuid,p_grade integer) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE c uuid;
BEGIN SELECT course_id INTO c FROM public.iw_students WHERE id=p_student;PERFORM iw_binary_private.teacher_guard(c);
 IF p_grade IS NOT NULL AND p_grade NOT BETWEEN 1 AND 6 THEN RAISE EXCEPTION 'INVALID_GRADE';END IF;
 UPDATE iw_binary_private.results SET released_grade=p_grade WHERE student_id=p_student AND check_task=10;
 IF NOT FOUND THEN RAISE EXCEPTION 'NOT_READY';END IF;
END $$;
REVOKE EXECUTE ON ALL FUNCTIONS IN SCHEMA iw_binary_private FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION iw_binary_private.info(),iw_binary_private.status(),iw_binary_private.submit(integer,text,boolean),iw_binary_private.start_check(),iw_binary_private.teacher(uuid),iw_binary_private.set_enabled(uuid,boolean),iw_binary_private.control(uuid,integer),iw_binary_private.release(uuid,integer) TO authenticated;
CREATE FUNCTION public.iw_binary_info() RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_binary_private.info() $$;
CREATE FUNCTION public.iw_binary_status() RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_binary_private.status() $$;
CREATE FUNCTION public.iw_binary_submit(p_task integer,p_answer text,p_exam boolean) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_binary_private.submit(p_task,p_answer,p_exam) $$;
CREATE FUNCTION public.iw_binary_start_check() RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_binary_private.start_check() $$;
CREATE FUNCTION public.iw_binary_teacher(p_course uuid) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_binary_private.teacher(p_course) $$;
CREATE FUNCTION public.iw_binary_set_enabled(p_course uuid,p_enabled boolean) RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_binary_private.set_enabled(p_course,p_enabled) $$;
CREATE FUNCTION public.iw_binary_control(p_student uuid,p_station integer) RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_binary_private.control(p_student,p_station) $$;
CREATE FUNCTION public.iw_binary_release(p_student uuid,p_grade integer) RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_binary_private.release(p_student,p_grade) $$;
REVOKE ALL ON FUNCTION public.iw_binary_info(),public.iw_binary_status(),public.iw_binary_submit(integer,text,boolean),public.iw_binary_start_check(),public.iw_binary_teacher(uuid),public.iw_binary_set_enabled(uuid,boolean),public.iw_binary_control(uuid,integer),public.iw_binary_release(uuid,integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_binary_info(),public.iw_binary_status(),public.iw_binary_submit(integer,text,boolean),public.iw_binary_start_check(),public.iw_binary_teacher(uuid),public.iw_binary_set_enabled(uuid,boolean),public.iw_binary_control(uuid,integer),public.iw_binary_release(uuid,integer) TO authenticated;
COMMIT;