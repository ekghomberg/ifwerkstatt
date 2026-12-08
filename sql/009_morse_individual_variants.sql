BEGIN;
SET LOCAL lock_timeout='3s';
SET LOCAL statement_timeout='15s';
LOCK TABLE iw_levels_private.morse_results IN ACCESS EXCLUSIVE MODE;
DO $migration$
DECLARE old_hash text; new_hash text;
BEGIN
IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='iw_levels_private' AND table_name='morse_results' AND column_name='variation_from') THEN
SELECT md5(coalesce(string_agg(md5(to_jsonb(r)::text),',' ORDER BY student_id),'')) INTO old_hash FROM iw_levels_private.morse_results r;
ALTER TABLE iw_levels_private.morse_results ADD COLUMN variation_from integer NOT NULL DEFAULT 24 CHECK (variation_from BETWEEN 0 AND 24);
UPDATE iw_levels_private.morse_results SET variation_from=least(task_no+1,24);
ALTER TABLE iw_levels_private.morse_results ALTER COLUMN variation_from SET DEFAULT 0;
SELECT md5(coalesce(string_agg(md5((to_jsonb(r)-'variation_from')::text),',' ORDER BY student_id),'')) INTO new_hash FROM iw_levels_private.morse_results r;
IF old_hash IS DISTINCT FROM new_hash THEN RAISE EXCEPTION 'Existing Morse records changed unexpectedly'; END IF;
END IF;
END $migration$;
CREATE OR REPLACE FUNCTION iw_levels_private.morse_word_individual(p_student uuid,p_variant integer,p_task integer,p_from integer)
RETURNS text LANGUAGE sql IMMUTABLE SET search_path='' AS $function$
SELECT CASE WHEN p_task<p_from THEN iw_levels_private.morse_word(p_variant,p_task)
ELSE (
 SELECT w FROM (SELECT iw_levels_private.morse_word(k,(p_task/3)*3) AS w FROM generate_series(0,6) k) pool
 WHERE NOT EXISTS (SELECT 1 FROM generate_series((p_task/3)*3,least(p_from-1,p_task-1)) t WHERE iw_levels_private.morse_word(p_variant,t)=pool.w)
 ORDER BY md5(p_student::text||':'||(p_task/3)::text||':'||w),w
 OFFSET greatest(0,p_task-greatest(p_from,(p_task/3)*3)) LIMIT 1
) END
$function$;
REVOKE ALL ON FUNCTION iw_levels_private.morse_word_individual(uuid,integer,integer,integer) FROM PUBLIC,anon,authenticated;
DO $migration$
DECLARE f regprocedure; def text; old_call text:='iw_levels_private.morse_word(s.variant,r.task_no)'; new_call text:='iw_levels_private.morse_word_individual(s.id,s.variant,r.task_no,r.variation_from)';
BEGIN
FOREACH f IN ARRAY ARRAY['iw_levels_private.morse_status()'::regprocedure,'iw_levels_private.morse_answer(integer,text,boolean)'::regprocedure] LOOP
def:=pg_get_functiondef(f);
IF strpos(def,new_call)>0 THEN CONTINUE; END IF;
IF strpos(def,old_call)=0 THEN RAISE EXCEPTION 'Unexpected function definition: %',f; END IF;
EXECUTE replace(def,old_call,new_call);
END LOOP;
END $migration$;
DO $test$
BEGIN
IF EXISTS (SELECT 1 FROM iw_levels_private.morse_results r JOIN public.iw_students s ON s.id=r.student_id WHERE r.task_no<r.variation_from AND r.task_no<24 AND iw_levels_private.morse_word_individual(s.id,s.variant,r.task_no,r.variation_from) IS DISTINCT FROM iw_levels_private.morse_word(s.variant,r.task_no)) THEN RAISE EXCEPTION 'Current task changed'; END IF;
IF EXISTS (SELECT 1 FROM generate_series(0,24) boundary CROSS JOIN generate_series(0,7) m CROSS JOIN generate_series(0,3) variant CROSS JOIN generate_series(1,8) pupil CROSS JOIN LATERAL (SELECT count(DISTINCT iw_levels_private.morse_word_individual(md5(pupil::text)::uuid,variant,t,boundary)) AS c FROM generate_series(m*3,m*3+2)t) z WHERE z.c<>3) THEN RAISE EXCEPTION 'Duplicate or missing mission word'; END IF;
IF (SELECT count(DISTINCT iw_levels_private.morse_word_individual(md5(pupil::text)::uuid,0,0,0)) FROM generate_series(1,100)pupil)<>7 THEN RAISE EXCEPTION 'Insufficient variation'; END IF;
END $test$;
COMMIT;