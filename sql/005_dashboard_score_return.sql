BEGIN;
-- Return the stored score, including when the completed-level trigger freezes a row.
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
 WHERE id=auth.uid() RETURNING revision,points INTO newrev,newpoints;
 RETURN jsonb_build_object('revision',newrev,'points',newpoints);
END; $$;
REVOKE ALL ON FUNCTION public.iw_save(jsonb,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.iw_save(jsonb,integer) TO authenticated;
COMMIT;