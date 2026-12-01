BEGIN;
CREATE FUNCTION iw_dashboard_private.course_code_suggestion() RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE words text[]:=ARRAY['MATS','LUNA','NOVA','LEO','MILO','NEMO','ORION','FALKE','TIGER','KOMET','STERN','ECHO','RAKETE','NEBEL','ATLAS','SONNE','MARS','PANDA','LOTUS','ROBIN','TURBO','FUCHS','WOLKE','DELFIN','ADLER','MOND','FUNK','HAFEN','WIND','SEGEL','KAPPA','DELTA']; candidate text; i integer;
BEGIN
 IF auth.uid() IS NULL OR NOT iw_private.is_teacher() THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 FOR i IN 1..50 LOOP
 candidate:=words[1+floor(random()*array_length(words,1))::integer]||lpad(floor(random()*1000)::integer::text,3,'0');
 IF NOT EXISTS(SELECT 1 FROM iw_private.courses WHERE upper(code)=candidate) THEN RETURN candidate;END IF;
 END LOOP;
 RAISE EXCEPTION 'IW_CODE_COLLISION';
END $$;
CREATE FUNCTION iw_dashboard_private.course_code_valid(p_code text) RETURNS text LANGUAGE plpgsql IMMUTABLE SET search_path='' AS $$
DECLARE c text:=upper(btrim(coalesce(p_code,'')));
BEGIN IF c !~ '^[A-Z0-9]{5,12}$' THEN RAISE EXCEPTION 'IW_BAD_CODE';END IF;RETURN c;END $$;
CREATE FUNCTION iw_dashboard_private.course_create(p_title text,p_code text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE c iw_private.courses; v text;
BEGIN
 IF auth.uid() IS NULL OR NOT iw_private.is_teacher() THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 IF char_length(btrim(coalesce(p_title,''))) NOT BETWEEN 1 AND 100 THEN RAISE EXCEPTION 'IW_BAD_TITLE';END IF;
 v:=iw_dashboard_private.course_code_valid(p_code);
 IF EXISTS(SELECT 1 FROM iw_private.courses WHERE upper(code)=v) THEN RAISE EXCEPTION 'IW_CODE_TAKEN';END IF;
 BEGIN INSERT INTO iw_private.courses(owner,title,code) VALUES(auth.uid(),btrim(p_title),v) RETURNING * INTO c;
 EXCEPTION WHEN unique_violation THEN RAISE EXCEPTION 'IW_CODE_TAKEN';END;
 RETURN to_jsonb(c);
END $$;
CREATE FUNCTION iw_dashboard_private.course_change_code(p_course uuid,p_code text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE c iw_private.courses;v text;
BEGIN
 PERFORM iw_binary_private.teacher_guard(p_course);
 v:=iw_dashboard_private.course_code_valid(p_code);
 IF EXISTS(SELECT 1 FROM iw_private.courses WHERE upper(code)=v AND id<>p_course) THEN RAISE EXCEPTION 'IW_CODE_TAKEN';END IF;
 BEGIN UPDATE iw_private.courses SET code=v WHERE id=p_course AND owner=auth.uid() RETURNING * INTO c;
 EXCEPTION WHEN unique_violation THEN RAISE EXCEPTION 'IW_CODE_TAKEN';END;
 IF NOT FOUND THEN RAISE EXCEPTION 'IW_FORBIDDEN';END IF;
 RETURN to_jsonb(c);
END $$;
REVOKE ALL ON FUNCTION iw_dashboard_private.course_code_valid(text),iw_dashboard_private.course_code_suggestion(),iw_dashboard_private.course_create(text,text),iw_dashboard_private.course_change_code(uuid,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION iw_dashboard_private.course_code_suggestion(),iw_dashboard_private.course_create(text,text),iw_dashboard_private.course_change_code(uuid,text) TO authenticated;
CREATE FUNCTION public.iw_course_code_suggestion() RETURNS text LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_dashboard_private.course_code_suggestion() $$;
CREATE FUNCTION public.iw_course_create(p_title text,p_code text) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_dashboard_private.course_create(p_title,p_code) $$;
CREATE FUNCTION public.iw_course_change_code(p_course uuid,p_code text) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_dashboard_private.course_change_code(p_course,p_code) $$;
REVOKE ALL ON FUNCTION public.iw_course_code_suggestion(),public.iw_course_create(text,text),public.iw_course_change_code(uuid,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_course_code_suggestion(),public.iw_course_create(text,text),public.iw_course_change_code(uuid,text) TO authenticated;
COMMIT;