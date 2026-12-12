BEGIN;
CREATE TABLE iw_private.practice_unlock_secret (
 singleton boolean PRIMARY KEY DEFAULT true CHECK(singleton),
 password_hash text NOT NULL
);
CREATE TABLE iw_private.practice_unlock_attempts (
 student_id uuid PRIMARY KEY REFERENCES public.iw_students(id) ON DELETE CASCADE,
 window_start timestamptz NOT NULL DEFAULT now(),
 failures integer NOT NULL DEFAULT 0 CHECK(failures>=0)
);
CREATE TABLE iw_private.practice_unlock_log (
 student_id uuid NOT NULL REFERENCES public.iw_students(id) ON DELETE CASCADE,
 level smallint NOT NULL CHECK(level IN (3,4)),
 checkpoint smallint NOT NULL CHECK(checkpoint IN (1,2)),
 approved_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(student_id,level,checkpoint)
);
ALTER TABLE iw_private.practice_unlock_secret ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_private.practice_unlock_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_private.practice_unlock_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON iw_private.practice_unlock_secret,iw_private.practice_unlock_attempts,iw_private.practice_unlock_log FROM PUBLIC,anon,authenticated;
CREATE FUNCTION iw_private.practice_unlock(l integer,k integer,p text) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students; h text; n integer; w timestamptz; ready boolean;
BEGIN
s:=iw_binary_private.student();
IF l IS NULL OR l NOT IN (3,4) OR k IS NULL OR k NOT IN (1,2) THEN RAISE EXCEPTION 'IW_FORBIDDEN';END IF;
IF (l=3 AND NOT iw_binary_private.enabled(s.course_id)) OR (l=4 AND NOT iw_caesar_private.enabled(s.course_id,s.id)) THEN RAISE EXCEPTION 'LEVEL_LOCKED';END IF;
PERFORM pg_advisory_xact_lock(hashtextextended(s.id::text,761));
IF l=3 THEN
 SELECT CASE WHEN k=1 THEN task=6 AND NOT practical1 ELSE task=12 AND practical1 AND NOT practical2 END INTO ready FROM iw_binary_private.results WHERE student_id=s.id FOR UPDATE;
ELSE
 SELECT CASE WHEN k=1 THEN task=6 AND NOT practical1 ELSE task=12 AND practical1 AND NOT practical2 END INTO ready FROM iw_caesar_private.results WHERE student_id=s.id FOR UPDATE;
END IF;
IF NOT coalesce(ready,false) THEN RETURN jsonb_build_object('ok',false,'message','Dieser Kontrollpunkt ist nicht offen. Bitte aktualisieren.');END IF;
IF EXISTS(SELECT 1 FROM iw_final_private.attempts WHERE student_id=s.id AND NOT archived AND submitted IS NULL AND deadline>clock_timestamp()) THEN RAISE EXCEPTION 'IW_EXAM_ACTIVE';END IF;
SELECT password_hash INTO h FROM iw_private.practice_unlock_secret WHERE singleton;
IF h IS NULL THEN RETURN jsonb_build_object('ok',false,'message','Passwortfreigabe noch nicht eingerichtet.');END IF;
INSERT INTO iw_private.practice_unlock_attempts(student_id) VALUES(s.id) ON CONFLICT DO NOTHING;
SELECT failures,window_start INTO n,w FROM iw_private.practice_unlock_attempts WHERE student_id=s.id FOR UPDATE;
IF w<=clock_timestamp()-interval '10 minutes' THEN n:=0;w:=clock_timestamp();END IF;
IF n>=5 THEN RETURN jsonb_build_object('ok',false,'message','Zu viele Fehlversuche. Bitte warte bis zu 10 Minuten oder nutze die Lehrkräftefreigabe.');END IF;
IF p IS NULL OR octet_length(p)>72 OR extensions.crypt(p,h) IS DISTINCT FROM h THEN
 UPDATE iw_private.practice_unlock_attempts SET failures=n+1,window_start=w WHERE student_id=s.id;
 RETURN jsonb_build_object('ok',false,'message',CASE WHEN n>=4 THEN 'Zu viele Fehlversuche. Bitte warte bis zu 10 Minuten.' ELSE 'Passwort nicht richtig.' END);
END IF;
IF l=3 THEN
 UPDATE iw_binary_private.results SET practical1=CASE WHEN k=1 THEN true ELSE practical1 END,practical2=CASE WHEN k=2 THEN true ELSE practical2 END,updated_at=now() WHERE student_id=s.id;
ELSE
 UPDATE iw_caesar_private.results SET practical1=CASE WHEN k=1 THEN true ELSE practical1 END,practical2=CASE WHEN k=2 THEN true ELSE practical2 END WHERE student_id=s.id;
END IF;
INSERT INTO iw_private.practice_unlock_log(student_id,level,checkpoint) VALUES(s.id,l,k) ON CONFLICT DO NOTHING;
UPDATE iw_private.practice_unlock_attempts SET failures=0,window_start=clock_timestamp() WHERE student_id=s.id;
RETURN jsonb_build_object('ok',true);
END $$;
CREATE FUNCTION public.iw_practice_unlock(p_level integer,p_checkpoint integer,p_password text) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_private.practice_unlock(p_level,p_checkpoint,p_password) $$;
REVOKE ALL ON FUNCTION iw_private.practice_unlock(integer,integer,text),public.iw_practice_unlock(integer,integer,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION iw_private.practice_unlock(integer,integer,text),public.iw_practice_unlock(integer,integer,text) TO authenticated;
COMMIT;
-- The password hash is provisioned separately in the private database. Never commit the password.
