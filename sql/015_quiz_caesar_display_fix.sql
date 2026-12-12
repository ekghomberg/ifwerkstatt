BEGIN;
DO $$ DECLARE d text; BEGIN
d:=pg_get_functiondef('iw_quiz_private.make_question(text,integer)'::regprocedure);
IF strpos(d,$old$shown:=chr(65+n%26)||' · Schlüssel '+(1+n%5)$old$)=0 THEN RAISE EXCEPTION 'Unexpected definition';END IF;
EXECUTE replace(d,$old$shown:=chr(65+n%26)||' · Schlüssel '+(1+n%5)$old$,$new$shown:=chr(65+n%26)||' · Schlüssel '||(1+n%5)::text$new$);
END $$;
COMMIT;