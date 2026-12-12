BEGIN;
CREATE FUNCTION iw_private.delete_student(c uuid,s uuid) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF auth.uid() IS NULL OR c IS NULL OR s IS NULL OR NOT coalesce(iw_private.staff_can_edit(c),false) THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(c::text,9721));
 PERFORM 1 FROM public.iw_students WHERE id=s AND course_id=c FOR UPDATE;
 IF NOT FOUND THEN RETURN false; END IF;
 -- Prevent orphaned two-player duels from continuing or appearing as valid results.
 -- The other participant's responses are retained; the affected duel no longer ranks.
 UPDATE iw_quiz_private.matches m SET status='cancelled'
 WHERE m.course_id=c AND m.status IN ('waiting','playing','finished')
 AND EXISTS(SELECT 1 FROM iw_quiz_private.members a WHERE a.match_id=m.id AND a.student_id=s);
 DELETE FROM public.iw_students WHERE id=s AND course_id=c;
 RETURN FOUND;
END $$;
CREATE FUNCTION public.iw_teacher_delete_student(p_course uuid,p_student uuid) RETURNS boolean
LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_private.delete_student(p_course,p_student) $$;
REVOKE ALL ON FUNCTION iw_private.delete_student(uuid,uuid),public.iw_teacher_delete_student(uuid,uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION iw_private.delete_student(uuid,uuid),public.iw_teacher_delete_student(uuid,uuid) TO authenticated;
COMMIT;