BEGIN;
CREATE SCHEMA iw_dashboard_private;
REVOKE ALL ON SCHEMA iw_dashboard_private FROM PUBLIC,anon,authenticated;
GRANT USAGE ON SCHEMA iw_dashboard_private TO authenticated;
CREATE TABLE iw_dashboard_private.overrides(student_id uuid REFERENCES public.iw_students(id) ON DELETE CASCADE,level integer CHECK(level BETWEEN 1 AND 3),enabled boolean NOT NULL,PRIMARY KEY(student_id,level));
CREATE TABLE iw_dashboard_private.wink_grades(student_id uuid PRIMARY KEY REFERENCES public.iw_students(id) ON DELETE CASCADE,grade integer NOT NULL CHECK(grade BETWEEN 1 AND 6));
CREATE TABLE iw_dashboard_private.help(student_id uuid PRIMARY KEY REFERENCES public.iw_students(id) ON DELETE CASCADE,level integer NOT NULL CHECK(level BETWEEN 0 AND 3),requested_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE iw_dashboard_private.training(student_id uuid REFERENCES public.iw_students(id) ON DELETE CASCADE,level integer CHECK(level BETWEEN 1 AND 3),seed integer NOT NULL DEFAULT floor(random()*1000000)::integer,seq integer NOT NULL DEFAULT 0,correct integer NOT NULL DEFAULT 0,streak integer NOT NULL DEFAULT 0,best integer NOT NULL DEFAULT 0,PRIMARY KEY(student_id,level));
ALTER TABLE iw_dashboard_private.overrides ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_dashboard_private.wink_grades ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_dashboard_private.help ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_dashboard_private.training ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON ALL TABLES IN SCHEMA iw_dashboard_private FROM PUBLIC,anon,authenticated;
CREATE FUNCTION iw_dashboard_private.override_for(c uuid,l integer) RETURNS boolean LANGUAGE sql STABLE SET search_path='' AS $$
 SELECT o.enabled FROM iw_dashboard_private.overrides o JOIN public.iw_students s ON s.id=o.student_id WHERE s.id=auth.uid() AND s.course_id=c AND o.level=l
$$;
CREATE OR REPLACE FUNCTION iw_levels_private.level_enabled(p_course uuid,p_level integer) RETURNS boolean LANGUAGE sql STABLE SET search_path='' AS $$
 SELECT coalesce(iw_dashboard_private.override_for(p_course,p_level),(SELECT enabled FROM iw_levels_private.level_access WHERE course_id=p_course AND level=p_level),p_level=1)
$$;
CREATE OR REPLACE FUNCTION iw_binary_private.enabled(c uuid) RETURNS boolean LANGUAGE sql STABLE SET search_path='' AS $$
 SELECT coalesce(iw_dashboard_private.override_for(c,3),(SELECT enabled FROM iw_binary_private.access WHERE course_id=c),false)
$$;
CREATE FUNCTION iw_dashboard_private.done(s jsonb) RETURNS boolean LANGUAGE sql IMMUTABLE SET search_path='' AS $$ SELECT coalesce(s->'completed'='[true,true,true,true,true,true]'::jsonb,false) $$;
CREATE OR REPLACE FUNCTION iw_levels_private.level_guard() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF auth.uid() IS NOT NULL AND auth.uid()=OLD.id THEN
 IF NOT iw_levels_private.level_enabled(OLD.course_id,1) THEN RAISE EXCEPTION 'LEVEL_LOCKED'; END IF;
 IF iw_dashboard_private.done(OLD.state) THEN
 NEW.state:=OLD.state; NEW.points:=OLD.points; NEW.revision:=OLD.revision; NEW.updated_at:=OLD.updated_at;
 END IF;
 END IF;
 RETURN NEW;
END $$;
CREATE FUNCTION iw_dashboard_private.student() RETURNS public.iw_students LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students;
BEGIN s:=iw_binary_private.student(); RETURN s; END $$;
CREATE FUNCTION iw_dashboard_private.allowed(c uuid,l integer) RETURNS boolean LANGUAGE sql STABLE SET search_path='' AS $$ SELECT CASE WHEN l=3 THEN iw_binary_private.enabled(c) WHEN l IN(1,2) THEN iw_levels_private.level_enabled(c,l) ELSE false END $$;
CREATE FUNCTION iw_dashboard_private.snapshot() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students;m iw_levels_private.morse_results;b iw_binary_private.results;g integer;h jsonb;n integer;
BEGIN
 s:=iw_dashboard_private.student();
 SELECT * INTO m FROM iw_levels_private.morse_results WHERE student_id=s.id;
 SELECT * INTO b FROM iw_binary_private.results WHERE student_id=s.id;
 SELECT grade INTO g FROM iw_dashboard_private.wink_grades WHERE student_id=s.id;
 SELECT to_jsonb(x)-'student_id' INTO h FROM iw_dashboard_private.help x WHERE student_id=s.id;
 n:=CASE WHEN jsonb_typeof(s.state->'completed')='array' THEN (SELECT count(*) FROM jsonb_array_elements(s.state->'completed') a WHERE a='true'::jsonb) ELSE 0 END;
 RETURN jsonb_build_object('name',s.name,'id',s.id,'help',h,'levels',jsonb_build_array(
 jsonb_build_object('level',1,'enabled',iw_dashboard_private.allowed(s.course_id,1),'done',iw_dashboard_private.done(s.state),'progress',n,'total',6,'points',s.points,'grade',g),
 jsonb_build_object('level',2,'enabled',iw_dashboard_private.allowed(s.course_id,2),'done',coalesce(m.task_no=24,false),'progress',coalesce(m.task_no,0),'total',24,'points',CASE WHEN m.released_grade IS NOT NULL THEN m.points END,'grade',m.released_grade,'best',coalesce(m.best_streak,0)),
 jsonb_build_object('level',3,'enabled',iw_dashboard_private.allowed(s.course_id,3),'done',coalesce(b.check_task=10,false),'progress',coalesce(b.task,0)+coalesce(b.check_task,0),'total',22,'points',CASE WHEN b.released_grade IS NOT NULL THEN b.check_points END,'grade',b.released_grade,'waiting',CASE WHEN b.task=6 AND NOT b.practical1 THEN 1 WHEN b.task=12 AND NOT b.practical2 THEN 2 ELSE 0 END)),
 'records',coalesce((SELECT jsonb_agg(jsonb_build_object('level',level,'best',best,'correct',correct,'attempts',seq) ORDER BY level) FROM iw_dashboard_private.training WHERE student_id=s.id),'[]'::jsonb));
END $$;
CREATE FUNCTION iw_dashboard_private.request_help(l integer) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students;
BEGIN s:=iw_dashboard_private.student();
 IF l IS NULL OR l NOT BETWEEN 0 AND 3 OR (l<>0 AND NOT iw_dashboard_private.allowed(s.course_id,l)) THEN RAISE EXCEPTION 'LEVEL_LOCKED';END IF;
 INSERT INTO iw_dashboard_private.help(student_id,level) VALUES(s.id,l) ON CONFLICT(student_id) DO NOTHING;
 RETURN iw_dashboard_private.snapshot();
END $$;
CREATE FUNCTION iw_dashboard_private.cancel_help() RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students;BEGIN s:=iw_dashboard_private.student();DELETE FROM iw_dashboard_private.help WHERE student_id=s.id;END $$;
CREATE FUNCTION iw_dashboard_private.teacher(c uuid) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN PERFORM iw_binary_private.teacher_guard(c);
 RETURN jsonb_build_object('students',coalesce((SELECT jsonb_agg(jsonb_build_object('id',s.id,'name',s.name,'done1',iw_dashboard_private.done(s.state),'grade1',g.grade,'overrides',coalesce((SELECT jsonb_object_agg(o.level::text,o.enabled) FROM iw_dashboard_private.overrides o WHERE o.student_id=s.id),'{}'::jsonb)) ORDER BY s.name,s.id) FROM public.iw_students s LEFT JOIN iw_dashboard_private.wink_grades g ON g.student_id=s.id WHERE s.course_id=c),'[]'::jsonb),
 'help',coalesce((SELECT jsonb_agg(jsonb_build_object('id',s.id,'name',s.name,'level',h.level,'requested_at',h.requested_at) ORDER BY h.requested_at) FROM iw_dashboard_private.help h JOIN public.iw_students s ON s.id=h.student_id WHERE s.course_id=c),'[]'::jsonb));
END $$;
CREATE FUNCTION iw_dashboard_private.target_guard(p uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE c uuid; BEGIN SELECT course_id INTO c FROM public.iw_students WHERE id=p;PERFORM iw_binary_private.teacher_guard(c);END $$;
CREATE FUNCTION iw_dashboard_private.set_override(p uuid,l integer,v boolean) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN PERFORM iw_dashboard_private.target_guard(p);IF l IS NULL OR l NOT BETWEEN 1 AND 3 THEN RAISE EXCEPTION 'INVALID_LEVEL';END IF;
 IF v IS NULL THEN DELETE FROM iw_dashboard_private.overrides WHERE student_id=p AND level=l;
 ELSE INSERT INTO iw_dashboard_private.overrides VALUES(p,l,v) ON CONFLICT(student_id,level) DO UPDATE SET enabled=excluded.enabled;END IF;
END $$;
CREATE FUNCTION iw_dashboard_private.grade_wink(p uuid,g integer) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN PERFORM iw_dashboard_private.target_guard(p);
 IF NOT EXISTS(SELECT 1 FROM public.iw_students WHERE id=p AND iw_dashboard_private.done(state)) OR (g IS NOT NULL AND g NOT BETWEEN 1 AND 6) THEN RAISE EXCEPTION 'NOT_READY'; END IF;
 IF g IS NULL THEN DELETE FROM iw_dashboard_private.wink_grades WHERE student_id=p;ELSE INSERT INTO iw_dashboard_private.wink_grades VALUES(p,g) ON CONFLICT(student_id) DO UPDATE SET grade=excluded.grade;END IF;
END $$;
CREATE FUNCTION iw_dashboard_private.resolve(p uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN PERFORM iw_dashboard_private.target_guard(p);DELETE FROM iw_dashboard_private.help WHERE student_id=p;END $$;
CREATE FUNCTION iw_dashboard_private.question(l integer,seed integer,n integer) RETURNS jsonb LANGUAGE plpgsql STABLE SET search_path='' AS $$
DECLARE a text; shown text; mode text; v integer;
BEGIN v:=mod(seed::bigint+7*n::bigint,26)::integer;
 IF l=1 THEN a:=chr(65+v);shown:=iw_private.pose(a);mode:='flag';
 ELSIF l=2 THEN a:=(ARRAY['SOS','FUNK','CODE','HALLO','NORD','LICHT','NEBEL','MAST','TOR','WIND','BOOT','ECHO','MORSE'])[1+mod(v,13)];shown:=iw_levels_private.morse_encode(a);mode:='morse';
 ELSIF l=3 THEN v:=mod(seed::bigint+13*n::bigint,32)::integer;IF mod(n,2)=0 THEN a:=v::text;shown:=iw_binary_private.bits(v,5);mode:='read';ELSE a:=iw_binary_private.bits(v,5);shown:=v::text;mode:='write';END IF;
 ELSE RAISE EXCEPTION 'INVALID_LEVEL';END IF;
 RETURN jsonb_build_object('shown',shown,'mode',mode,'answer',a);
END $$;
CREATE FUNCTION iw_dashboard_private.train(l integer) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students;r iw_dashboard_private.training;
BEGIN s:=iw_dashboard_private.student();IF l IS NULL OR NOT iw_dashboard_private.allowed(s.course_id,l) THEN RAISE EXCEPTION 'LEVEL_LOCKED';END IF;
 INSERT INTO iw_dashboard_private.training(student_id,level) VALUES(s.id,l) ON CONFLICT DO NOTHING;
 SELECT * INTO r FROM iw_dashboard_private.training WHERE student_id=s.id AND level=l;
 RETURN (iw_dashboard_private.question(l,r.seed,r.seq)-'answer')||jsonb_build_object('seq',r.seq,'best',r.best,'streak',r.streak,'correct_total',r.correct);
END $$;
CREATE FUNCTION iw_dashboard_private.train_answer(l integer,n integer,a text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students;r iw_dashboard_private.training;q jsonb;ok boolean;
BEGIN s:=iw_dashboard_private.student();IF l IS NULL OR NOT iw_dashboard_private.allowed(s.course_id,l) THEN RAISE EXCEPTION 'LEVEL_LOCKED';END IF;
 IF a IS NULL OR length(a)>80 OR n IS NULL THEN RAISE EXCEPTION 'INVALID_ANSWER';END IF;
 SELECT * INTO r FROM iw_dashboard_private.training WHERE student_id=s.id AND level=l FOR UPDATE;
 IF NOT FOUND OR r.seq<>n THEN RAISE EXCEPTION 'TASK_CHANGED';END IF;
 q:=iw_dashboard_private.question(l,r.seed,r.seq);ok:=upper(btrim(a))=q->>'answer';
 UPDATE iw_dashboard_private.training SET seq=seq+1,correct=correct+CASE WHEN ok THEN 1 ELSE 0 END,streak=CASE WHEN ok THEN streak+1 ELSE 0 END,best=greatest(best,CASE WHEN ok THEN streak+1 ELSE 0 END) WHERE student_id=s.id AND level=l;
 RETURN iw_dashboard_private.train(l)||jsonb_build_object('correct',ok,'solution',q->>'answer');
END $$;
REVOKE EXECUTE ON ALL FUNCTIONS IN SCHEMA iw_dashboard_private FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION iw_dashboard_private.snapshot() TO authenticated;
CREATE FUNCTION public.iw_dash_snapshot() RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_dashboard_private.snapshot() $$;
REVOKE ALL ON FUNCTION public.iw_dash_snapshot() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_dash_snapshot() TO authenticated;
GRANT EXECUTE ON FUNCTION iw_dashboard_private.request_help(integer) TO authenticated;
CREATE FUNCTION public.iw_dash_request_help(p_level integer) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_dashboard_private.request_help(p_level) $$;
REVOKE ALL ON FUNCTION public.iw_dash_request_help(integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_dash_request_help(integer) TO authenticated;
GRANT EXECUTE ON FUNCTION iw_dashboard_private.cancel_help() TO authenticated;
CREATE FUNCTION public.iw_dash_cancel_help() RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_dashboard_private.cancel_help() $$;
REVOKE ALL ON FUNCTION public.iw_dash_cancel_help() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_dash_cancel_help() TO authenticated;
GRANT EXECUTE ON FUNCTION iw_dashboard_private.teacher(uuid) TO authenticated;
CREATE FUNCTION public.iw_dash_teacher(p_course uuid) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_dashboard_private.teacher(p_course) $$;
REVOKE ALL ON FUNCTION public.iw_dash_teacher(uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_dash_teacher(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION iw_dashboard_private.set_override(uuid,integer,boolean) TO authenticated;
CREATE FUNCTION public.iw_dash_set_override(p_student uuid,p_level integer,p_enabled boolean) RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_dashboard_private.set_override(p_student,p_level,p_enabled) $$;
REVOKE ALL ON FUNCTION public.iw_dash_set_override(uuid,integer,boolean) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_dash_set_override(uuid,integer,boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION iw_dashboard_private.grade_wink(uuid,integer) TO authenticated;
CREATE FUNCTION public.iw_dash_grade_wink(p_student uuid,p_grade integer) RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_dashboard_private.grade_wink(p_student,p_grade) $$;
REVOKE ALL ON FUNCTION public.iw_dash_grade_wink(uuid,integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_dash_grade_wink(uuid,integer) TO authenticated;
GRANT EXECUTE ON FUNCTION iw_dashboard_private.resolve(uuid) TO authenticated;
CREATE FUNCTION public.iw_dash_resolve(p_student uuid) RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_dashboard_private.resolve(p_student) $$;
REVOKE ALL ON FUNCTION public.iw_dash_resolve(uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_dash_resolve(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION iw_dashboard_private.train(integer) TO authenticated;
CREATE FUNCTION public.iw_dash_train(p_level integer) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_dashboard_private.train(p_level) $$;
REVOKE ALL ON FUNCTION public.iw_dash_train(integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_dash_train(integer) TO authenticated;
GRANT EXECUTE ON FUNCTION iw_dashboard_private.train_answer(integer,integer,text) TO authenticated;
CREATE FUNCTION public.iw_dash_train_answer(p_level integer,p_seq integer,p_answer text) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_dashboard_private.train_answer(p_level,p_seq,p_answer) $$;
REVOKE ALL ON FUNCTION public.iw_dash_train_answer(integer,integer,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_dash_train_answer(integer,integer,text) TO authenticated;
COMMIT;