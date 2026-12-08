BEGIN;
SET LOCAL lock_timeout='3s';
SET LOCAL statement_timeout='30s';
CREATE TABLE iw_private.staff (
 id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 email text NOT NULL UNIQUE CHECK(email=lower(email) AND email ~ '^[^@[:space:]]+@ekgho[.]de$'),
 name text NOT NULL CHECK(char_length(name) BETWEEN 1 AND 100),
 initials text NOT NULL CHECK(initials ~ '^[A-Z0-9]{2,12}$'),
 role text NOT NULL DEFAULT 'teacher' CHECK(role IN ('teacher','admin')),
 active boolean NOT NULL DEFAULT true,created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE iw_private.staff_invites (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),email text NOT NULL CHECK(email=lower(email) AND email ~ '^[^@[:space:]]+@ekgho[.]de$'),
 token_hash bytea NOT NULL UNIQUE,created_by uuid NOT NULL REFERENCES iw_private.staff(id),created_at timestamptz NOT NULL DEFAULT now(),
 expires_at timestamptz NOT NULL DEFAULT now()+interval '7 days',used_at timestamptz,used_by uuid REFERENCES iw_private.staff(id),revoked_at timestamptz
);
CREATE TABLE iw_private.staff_shares (
 course_id uuid NOT NULL REFERENCES iw_private.courses(id) ON DELETE CASCADE,
 staff_id uuid NOT NULL REFERENCES iw_private.staff(id) ON DELETE CASCADE,
 granted_by uuid NOT NULL REFERENCES iw_private.staff(id),created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(course_id,staff_id)
);
ALTER TABLE iw_private.staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_private.staff_invites ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_private.staff_shares ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON iw_private.staff,iw_private.staff_invites,iw_private.staff_shares FROM PUBLIC,anon,authenticated;
DO $$ DECLARE a uuid; e text; n int; BEGIN
SELECT count(DISTINCT c.owner) INTO n FROM iw_private.courses c JOIN auth.users u ON u.id=c.owner JOIN tw_private.teachers t ON t.id=c.owner WHERE c.title ILIKE '%HOUG%' AND u.email_confirmed_at IS NOT NULL AND lower(u.email) IN ('kevin.hougardy@ekgho.de','k.hougardy@ekgho.de','houg@ekgho.de','kevinhougardy@ekgho.de');
IF n<>1 THEN RAISE EXCEPTION 'Cannot uniquely verify existing administrator';END IF;
SELECT DISTINCT c.owner,lower(u.email) INTO a,e FROM iw_private.courses c JOIN auth.users u ON u.id=c.owner JOIN tw_private.teachers t ON t.id=c.owner WHERE c.title ILIKE '%HOUG%' AND u.email_confirmed_at IS NOT NULL AND lower(u.email) IN ('kevin.hougardy@ekgho.de','k.hougardy@ekgho.de','houg@ekgho.de','kevinhougardy@ekgho.de');
INSERT INTO iw_private.staff(id,email,name,initials,role) VALUES(a,e,'Kevin Hougardy','HOUG','admin');
END $$;
CREATE OR REPLACE FUNCTION iw_private.is_teacher() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT auth.uid() IS NOT NULL AND NOT coalesce((auth.jwt()->>'is_anonymous')::boolean,false)
 AND EXISTS(SELECT 1 FROM iw_private.staff s JOIN auth.users u ON u.id=s.id WHERE s.id=auth.uid() AND s.active AND u.email_confirmed_at IS NOT NULL AND lower(u.email)=s.email)
$$;
CREATE FUNCTION iw_private.staff_admin() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT iw_private.is_teacher() AND EXISTS(SELECT 1 FROM iw_private.staff WHERE id=auth.uid() AND role='admin')
$$;
CREATE FUNCTION iw_private.staff_can_edit(c uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT iw_private.is_teacher() AND EXISTS(SELECT 1 FROM iw_private.courses k WHERE k.id=c AND (k.owner=auth.uid() OR iw_private.staff_admin() OR EXISTS(SELECT 1 FROM iw_private.staff_shares s WHERE s.course_id=k.id AND s.staff_id=auth.uid())))
$$;
CREATE FUNCTION iw_private.staff_can_share(c uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT iw_private.is_teacher() AND EXISTS(SELECT 1 FROM iw_private.courses k WHERE k.id=c AND (k.owner=auth.uid() OR iw_private.staff_admin()))
$$;
CREATE OR REPLACE FUNCTION iw_binary_private.teacher_guard(c uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
 BEGIN IF NOT iw_private.staff_can_edit(c) THEN RAISE EXCEPTION 'IW_FORBIDDEN';END IF;END $$;
DO $$ DECLARE f regprocedure; def text; old text; replacement text; BEGIN
 FOR f,old,replacement IN SELECT * FROM (VALUES
 ('iw_levels_private.level_set(uuid,integer,boolean)'::regprocedure,'EXISTS(SELECT 1 FROM iw_private.courses WHERE id=p_course AND owner=auth.uid())','iw_private.staff_can_edit(p_course)'),
 ('iw_levels_private.level_teacher(uuid)'::regprocedure,'EXISTS(SELECT 1 FROM iw_private.courses WHERE id=p_course AND owner=auth.uid())','iw_private.staff_can_edit(p_course)'),
 ('iw_levels_private.morse_release(uuid,integer)'::regprocedure,'c.owner=auth.uid()','iw_private.staff_can_edit(c.id)'),
 ('iw_dashboard_private.course_change_code(uuid,text)'::regprocedure,'owner=auth.uid()','iw_private.staff_can_edit(id)'),
 ('public.iw_teacher_courses()'::regprocedure,'c.owner=auth.uid()','iw_private.staff_can_edit(c.id)'),
 ('public.iw_teacher_rotate(uuid)'::regprocedure,'owner=auth.uid()','iw_private.staff_can_edit(id)'),
 ('public.iw_teacher_score(uuid,integer,text)'::regprocedure,'c.owner=auth.uid()','iw_private.staff_can_edit(c.id)'),
 ('public.iw_teacher_set_open(uuid,boolean)'::regprocedure,'owner=auth.uid()','iw_private.staff_can_edit(id)'),
 ('public.iw_teacher_students(uuid)'::regprocedure,'EXISTS(SELECT 1 FROM iw_private.courses WHERE id=p_course AND owner=auth.uid())','iw_private.staff_can_edit(p_course)')
 ) v(f,old,replacement) LOOP
 def:=pg_get_functiondef(f);IF strpos(def,old)=0 THEN RAISE EXCEPTION 'Unexpected definition %',f;END IF;
 EXECUTE replace(def,old,replacement);
 END LOOP;
END $$;
CREATE FUNCTION iw_private.staff_profile() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN IF NOT iw_private.is_teacher() THEN RETURN NULL;END IF;
RETURN (SELECT jsonb_build_object('id',id,'name',name,'initials',initials,'email',email,'role',role) FROM iw_private.staff WHERE id=auth.uid());END $$;
CREATE FUNCTION iw_private.staff_catalog() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN IF NOT iw_private.is_teacher() THEN RAISE EXCEPTION 'IW_FORBIDDEN';END IF;
RETURN jsonb_build_object('courses',coalesce((SELECT jsonb_agg(jsonb_build_object('id',c.id,'title',c.title,'owner',coalesce(s.initials,'–'),'editable',iw_private.staff_can_edit(c.id),'shareable',iw_private.staff_can_share(c.id),'shared',CASE WHEN iw_private.staff_can_share(c.id) THEN coalesce((SELECT jsonb_agg(sh.staff_id) FROM iw_private.staff_shares sh WHERE sh.course_id=c.id),'[]'::jsonb) ELSE '[]'::jsonb END) ORDER BY c.title) FROM iw_private.courses c LEFT JOIN iw_private.staff s ON s.id=c.owner),'[]'::jsonb),
'staff',coalesce((SELECT jsonb_agg(jsonb_build_object('id',id,'name',name,'initials',initials,'role',role,'active',active,'email',CASE WHEN iw_private.staff_admin() THEN email END) ORDER BY name) FROM iw_private.staff WHERE active OR iw_private.staff_admin()),'[]'::jsonb),
'invites',CASE WHEN iw_private.staff_admin() THEN coalesce((SELECT jsonb_agg(jsonb_build_object('id',id,'email',email,'expires_at',expires_at,'used_at',used_at,'revoked_at',revoked_at) ORDER BY created_at DESC) FROM iw_private.staff_invites),'[]'::jsonb) ELSE '[]'::jsonb END);END $$;
CREATE FUNCTION iw_private.staff_invite(e text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE token text; i uuid; expiry timestamptz; BEGIN
IF NOT iw_private.staff_admin() THEN RAISE EXCEPTION 'IW_FORBIDDEN';END IF;
e:=lower(btrim(coalesce(e,'')));IF e !~ '^[^@[:space:]]+@ekgho[.]de$' OR char_length(e)>180 THEN RAISE EXCEPTION 'IW_SCHOOL_EMAIL';END IF;
IF EXISTS(SELECT 1 FROM iw_private.staff WHERE email=e) THEN RAISE EXCEPTION 'IW_STAFF_EXISTS';END IF;
PERFORM pg_advisory_xact_lock(hashtextextended(e,813));
UPDATE iw_private.staff_invites SET revoked_at=now() WHERE email=e AND used_at IS NULL AND revoked_at IS NULL;
token:=replace(gen_random_uuid()::text,'-','')||replace(gen_random_uuid()::text,'-','');
INSERT INTO iw_private.staff_invites(email,token_hash,created_by) VALUES(e,sha256(convert_to(token,'UTF8')),auth.uid()) RETURNING id,expires_at INTO i,expiry;
RETURN jsonb_build_object('id',i,'token',token,'expires_at',expiry);END $$;
CREATE FUNCTION iw_private.staff_accept(t text,n text,k text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE i iw_private.staff_invites;e text;BEGIN
IF auth.uid() IS NULL OR coalesce((auth.jwt()->>'is_anonymous')::boolean,false) THEN RAISE EXCEPTION 'IW_FORBIDDEN';END IF;
SELECT lower(email) INTO e FROM auth.users WHERE id=auth.uid() AND email_confirmed_at IS NOT NULL;
IF e IS NULL THEN RAISE EXCEPTION 'IW_CONFIRM_EMAIL';END IF;
IF t IS NULL OR t !~ '^[a-f0-9]{64}$' THEN RAISE EXCEPTION 'IW_INVITE_INVALID';END IF;
n:=btrim(coalesce(n,''));k:=upper(btrim(coalesce(k,'')));IF char_length(n) NOT BETWEEN 1 AND 100 OR k !~ '^[A-Z0-9]{2,12}$' THEN RAISE EXCEPTION 'IW_BAD_PROFILE';END IF;
SELECT * INTO i FROM iw_private.staff_invites WHERE token_hash=sha256(convert_to(t,'UTF8')) FOR UPDATE;
IF NOT FOUND OR i.used_at IS NOT NULL OR i.revoked_at IS NOT NULL OR i.expires_at<=clock_timestamp() OR i.email<>e THEN RAISE EXCEPTION 'IW_INVITE_INVALID';END IF;
IF EXISTS(SELECT 1 FROM iw_private.staff WHERE id=auth.uid() OR email=e) THEN RAISE EXCEPTION 'IW_STAFF_EXISTS';END IF;
INSERT INTO iw_private.staff(id,email,name,initials) VALUES(auth.uid(),e,n,k);
UPDATE iw_private.staff_invites SET used_at=now(),used_by=auth.uid() WHERE id=i.id;
RETURN iw_private.staff_profile();END $$;
CREATE FUNCTION iw_private.staff_revoke(i uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN IF NOT iw_private.staff_admin() THEN RAISE EXCEPTION 'IW_FORBIDDEN';END IF;UPDATE iw_private.staff_invites SET revoked_at=now() WHERE id=i AND used_at IS NULL AND revoked_at IS NULL;END $$;
CREATE FUNCTION iw_private.staff_active(p uuid,v boolean) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN IF NOT iw_private.staff_admin() OR v IS NULL THEN RAISE EXCEPTION 'IW_FORBIDDEN';END IF;
UPDATE iw_private.staff SET active=v WHERE id=p AND role='teacher';IF NOT FOUND THEN RAISE EXCEPTION 'IW_FORBIDDEN';END IF;END $$;
CREATE FUNCTION iw_private.staff_share(c uuid,p uuid,v boolean) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN IF NOT iw_private.staff_can_share(c) OR v IS NULL THEN RAISE EXCEPTION 'IW_FORBIDDEN';END IF;
IF v THEN IF NOT EXISTS(SELECT 1 FROM iw_private.staff WHERE id=p AND active) THEN RAISE EXCEPTION 'IW_FORBIDDEN';END IF;INSERT INTO iw_private.staff_shares(course_id,staff_id,granted_by) VALUES(c,p,auth.uid()) ON CONFLICT DO NOTHING;
ELSE DELETE FROM iw_private.staff_shares WHERE course_id=c AND staff_id=p;END IF;END $$;
CREATE FUNCTION public.iw_staff_profile() RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_private.staff_profile() $$;
REVOKE ALL ON FUNCTION public.iw_staff_profile(),iw_private.staff_profile() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_staff_profile(),iw_private.staff_profile() TO authenticated;
CREATE FUNCTION public.iw_staff_catalog() RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_private.staff_catalog() $$;
REVOKE ALL ON FUNCTION public.iw_staff_catalog(),iw_private.staff_catalog() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_staff_catalog(),iw_private.staff_catalog() TO authenticated;
CREATE FUNCTION public.iw_staff_invite(p_email text) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_private.staff_invite(p_email) $$;
REVOKE ALL ON FUNCTION public.iw_staff_invite(text),iw_private.staff_invite(text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_staff_invite(text),iw_private.staff_invite(text) TO authenticated;
CREATE FUNCTION public.iw_staff_accept(p_token text,p_name text,p_initials text) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_private.staff_accept(p_token,p_name,p_initials) $$;
REVOKE ALL ON FUNCTION public.iw_staff_accept(text,text,text),iw_private.staff_accept(text,text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_staff_accept(text,text,text),iw_private.staff_accept(text,text,text) TO authenticated;
CREATE FUNCTION public.iw_staff_revoke(p_invite uuid) RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_private.staff_revoke(p_invite) $$;
REVOKE ALL ON FUNCTION public.iw_staff_revoke(uuid),iw_private.staff_revoke(uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_staff_revoke(uuid),iw_private.staff_revoke(uuid) TO authenticated;
CREATE FUNCTION public.iw_staff_active(p_staff uuid,p_active boolean) RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_private.staff_active(p_staff,p_active) $$;
REVOKE ALL ON FUNCTION public.iw_staff_active(uuid,boolean),iw_private.staff_active(uuid,boolean) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_staff_active(uuid,boolean),iw_private.staff_active(uuid,boolean) TO authenticated;
CREATE FUNCTION public.iw_staff_share(p_course uuid,p_staff uuid,p_enabled boolean) RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_private.staff_share(p_course,p_staff,p_enabled) $$;
REVOKE ALL ON FUNCTION public.iw_staff_share(uuid,uuid,boolean),iw_private.staff_share(uuid,uuid,boolean) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.iw_staff_share(uuid,uuid,boolean),iw_private.staff_share(uuid,uuid,boolean) TO authenticated;
REVOKE ALL ON FUNCTION iw_private.staff_admin(),iw_private.staff_can_edit(uuid),iw_private.staff_can_share(uuid) FROM PUBLIC,anon,authenticated;
GRANT USAGE ON SCHEMA iw_private TO authenticated;
COMMIT;