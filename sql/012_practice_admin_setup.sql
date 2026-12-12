BEGIN;
CREATE FUNCTION iw_private.practice_setup(p text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF NOT iw_private.staff_admin() THEN RAISE EXCEPTION 'IW_FORBIDDEN'; END IF;
 IF p IS NULL OR char_length(p)<8 OR octet_length(p)>72 THEN RAISE EXCEPTION 'Passwort: mindestens 8 Zeichen, höchstens 72 Bytes';END IF;
 INSERT INTO iw_private.practice_unlock_secret(singleton,password_hash) VALUES(true,extensions.crypt(p,extensions.gen_salt('bf',10))) ON CONFLICT(singleton) DO UPDATE SET password_hash=excluded.password_hash;
END $$;
CREATE FUNCTION public.iw_practice_setup(p_password text) RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_private.practice_setup(p_password) $$;
REVOKE ALL ON FUNCTION iw_private.practice_setup(text),public.iw_practice_setup(text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION iw_private.practice_setup(text),public.iw_practice_setup(text) TO authenticated;
COMMIT;