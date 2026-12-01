BEGIN;
ALTER TABLE iw_dashboard_private.help DROP CONSTRAINT help_level_check;
ALTER TABLE iw_dashboard_private.help ADD CONSTRAINT help_level_check CHECK(level BETWEEN 0 AND 4);
CREATE FUNCTION iw_caesar_private.help() RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students;BEGIN s:=iw_caesar_private.student();INSERT INTO iw_dashboard_private.help(student_id,level) VALUES(s.id,4) ON CONFLICT(student_id) DO NOTHING;END $$;
REVOKE ALL ON FUNCTION iw_caesar_private.help() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION iw_caesar_private.help() TO authenticated;
CREATE FUNCTION public.iw_caesar_help() RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_caesar_private.help() $$;
REVOKE ALL ON FUNCTION public.iw_caesar_help() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_caesar_help() TO authenticated;
COMMIT;