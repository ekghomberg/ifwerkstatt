BEGIN;
CREATE SCHEMA iw_quiz_private;
REVOKE ALL ON SCHEMA iw_quiz_private FROM PUBLIC,anon,authenticated;
GRANT USAGE ON SCHEMA iw_quiz_private TO authenticated;
CREATE TABLE iw_quiz_private.settings(course_id uuid PRIMARY KEY REFERENCES iw_private.courses(id) ON DELETE CASCADE,enabled boolean NOT NULL DEFAULT false,seconds integer NOT NULL DEFAULT 30 CHECK(seconds IN(30,60,90)));
CREATE TABLE iw_quiz_private.profiles(student_id uuid PRIMARY KEY REFERENCES public.iw_students(id) ON DELETE CASCADE,avatar int NOT NULL DEFAULT 0 CHECK(avatar BETWEEN 0 AND 39),alias text NOT NULL DEFAULT upper(substr(replace(gen_random_uuid()::text,'-',''),1,8)));
CREATE TABLE iw_quiz_private.matches(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),course_id uuid NOT NULL REFERENCES iw_private.courses(id) ON DELETE CASCADE,code text NOT NULL UNIQUE DEFAULT upper(substr(replace(gen_random_uuid()::text,'-',''),1,12)),kind text NOT NULL CHECK(kind IN('random','invite')),aided boolean NOT NULL,seconds integer NOT NULL CHECK(seconds IN(30,60,90)),status text NOT NULL DEFAULT 'waiting' CHECK(status IN('waiting','playing','finished','cancelled')),round int NOT NULL DEFAULT 0 CHECK(round BETWEEN 0 AND 6),created_at timestamptz NOT NULL DEFAULT now(),finished_at timestamptz);
CREATE TABLE iw_quiz_private.members(match_id uuid REFERENCES iw_quiz_private.matches(id) ON DELETE CASCADE,student_id uuid REFERENCES public.iw_students(id) ON DELETE CASCADE,seat int NOT NULL CHECK(seat IN(0,1)),progress int NOT NULL DEFAULT 0 CHECK(progress BETWEEN 0 AND 18),score int NOT NULL DEFAULT 0 CHECK(score BETWEEN 0 AND 18),deadline timestamptz,PRIMARY KEY(match_id,student_id),UNIQUE(match_id,seat));
CREATE TABLE iw_quiz_private.questions(match_id uuid REFERENCES iw_quiz_private.matches(id) ON DELETE CASCADE,idx int NOT NULL CHECK(idx BETWEEN 0 AND 17),category text NOT NULL,n int NOT NULL,question jsonb NOT NULL,answer text NOT NULL,PRIMARY KEY(match_id,idx),UNIQUE(match_id,category,n));
CREATE TABLE iw_quiz_private.responses(match_id uuid,student_id uuid,idx int NOT NULL,correct boolean NOT NULL,PRIMARY KEY(match_id,student_id,idx),FOREIGN KEY(match_id,student_id) REFERENCES iw_quiz_private.members(match_id,student_id) ON DELETE CASCADE,FOREIGN KEY(match_id,idx) REFERENCES iw_quiz_private.questions(match_id,idx) ON DELETE CASCADE);
ALTER TABLE iw_quiz_private.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_quiz_private.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_quiz_private.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_quiz_private.members ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_quiz_private.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE iw_quiz_private.responses ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON ALL TABLES IN SCHEMA iw_quiz_private FROM PUBLIC,anon,authenticated;
CREATE INDEX ON iw_quiz_private.matches(course_id,status);
CREATE INDEX ON iw_quiz_private.members(student_id);
CREATE FUNCTION iw_quiz_private.teacher(c uuid,en boolean DEFAULT NULL,secs integer DEFAULT NULL) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE cfg iw_quiz_private.settings;
BEGIN
IF NOT iw_private.staff_can_edit(c) THEN RAISE EXCEPTION 'IW_FORBIDDEN';END IF;
PERFORM pg_advisory_xact_lock(hashtextextended(c::text,9721));
IF en IS NOT NULL THEN
IF secs IS NULL OR secs NOT IN(30,60,90) THEN RAISE EXCEPTION 'INVALID_TIME';END IF;
INSERT INTO iw_quiz_private.settings(course_id,enabled,seconds) VALUES(c,en,secs) ON CONFLICT(course_id) DO UPDATE SET enabled=excluded.enabled,seconds=excluded.seconds;
IF NOT en THEN UPDATE iw_quiz_private.matches SET status='cancelled' WHERE course_id=c AND status IN('waiting','playing');END IF;
END IF;
SELECT * INTO cfg FROM iw_quiz_private.settings WHERE course_id=c;
RETURN jsonb_build_object('enabled',coalesce(cfg.enabled,false),'seconds',coalesce(cfg.seconds,30),'waiting',(SELECT count(*) FROM iw_quiz_private.matches WHERE course_id=c AND status='waiting' AND created_at>now()-interval '24 hours'),'playing',(SELECT count(*) FROM iw_quiz_private.matches WHERE course_id=c AND status='playing' AND created_at>now()-interval '24 hours'),'finished',(SELECT count(*) FROM iw_quiz_private.matches WHERE course_id=c AND status='finished'));
END $$;
CREATE FUNCTION iw_quiz_private.make_question(cat text,n int) RETURNS jsonb LANGUAGE plpgsql IMMUTABLE SET search_path='' AS $$
DECLARE b text:=lpad(n::bit(5)::text,5,'0');a text;opts jsonb;prompt text;shown text;
BEGIN
IF cat='read' THEN prompt:='Welche Zahl zeigt dieser Binärcode?';shown:=b;a:=n::text;opts:=jsonb_build_array(a,((n+1)%32)::text,((n+4)%32)::text,((n+16)%32)::text);
ELSIF cat='write' THEN prompt:='Welcher Binärcode passt zu dieser Zahl?';shown:=n::text;a:=b;opts:=jsonb_build_array(a,((n+1)%32)::bit(5)::text,((n+4)%32)::bit(5)::text,((n+16)%32)::bit(5)::text);
ELSIF cat='lights' THEN prompt:='Wie viele Lampen sind eingeschaltet?';shown:=b;a:=length(replace(b,'0',''))::text;opts:=jsonb_build_array(a,((a::int+1)%6)::text,((a::int+2)%6)::text,((a::int+3)%6)::text);
ELSE RAISE EXCEPTION 'INVALID_CATEGORY';END IF;
RETURN jsonb_build_object('prompt',prompt,'shown',shown,'options',opts,'answer',a,'category',cat);
END $$;
CREATE FUNCTION iw_quiz_private.play(action text DEFAULT 'status',payload jsonb DEFAULT '{}'::jsonb) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students; cfg iw_quiz_private.settings; m iw_quiz_private.matches; me iw_quiz_private.members; q iw_quiz_private.questions; profile iw_quiz_private.profiles; aid boolean; cat text; n int; i int; data jsonb; answer text; ok boolean; members jsonb; board jsonb; feedback jsonb;
BEGIN
s:=iw_binary_private.student();
IF NOT EXISTS(SELECT 1 FROM iw_binary_private.results WHERE student_id=s.id AND check_task=10) OR NOT iw_binary_private.enabled(s.course_id) THEN RETURN jsonb_build_object('state','locked','message','Schließe zuerst den Binär-Wissenscheck ab.');END IF;
IF EXISTS(SELECT 1 FROM iw_final_private.attempts WHERE student_id=s.id AND NOT archived AND submitted IS NULL AND deadline>clock_timestamp()) OR EXISTS(SELECT 1 FROM iw_caesar_private.results WHERE student_id=s.id AND started AND exam<10) THEN RETURN jsonb_build_object('state','locked','message','Beende zuerst deinen Wissenscheck.');END IF;
PERFORM pg_advisory_xact_lock(hashtextextended(s.course_id::text,9721));
SELECT * INTO cfg FROM iw_quiz_private.settings WHERE course_id=s.course_id;
IF NOT coalesce(cfg.enabled,false) THEN RETURN jsonb_build_object('state','locked','message','Die Lehrkraft hat die Arena noch nicht freigegeben.');END IF;
UPDATE iw_quiz_private.matches SET status='cancelled' WHERE course_id=s.course_id AND status IN('waiting','playing') AND created_at<clock_timestamp()-interval '24 hours';
INSERT INTO iw_quiz_private.profiles(student_id) VALUES(s.id) ON CONFLICT DO NOTHING;
SELECT * INTO profile FROM iw_quiz_private.profiles WHERE student_id=s.id;
SELECT x.* INTO m FROM iw_quiz_private.matches x JOIN iw_quiz_private.members y ON y.match_id=x.id WHERE y.student_id=s.id AND x.course_id=s.course_id AND x.status IN('waiting','playing') ORDER BY x.created_at DESC LIMIT 1;
IF action='avatar' THEN
IF m.id IS NOT NULL THEN RAISE EXCEPTION 'DUEL_ACTIVE';END IF;
UPDATE iw_quiz_private.profiles SET avatar=(payload->>'avatar')::int WHERE student_id=s.id RETURNING * INTO profile;
ELSIF action IN('random','invite','join') THEN
IF m.id IS NOT NULL THEN RAISE EXCEPTION 'DUEL_ACTIVE';END IF;
aid:=coalesce((payload->>'aided')::boolean,true);
IF action='join' THEN
SELECT * INTO m FROM iw_quiz_private.matches WHERE course_id=s.course_id AND status='waiting' AND kind='invite' AND code=upper(btrim(payload->>'code')) LIMIT 1;
IF m.id IS NULL THEN RAISE EXCEPTION 'CODE_INVALID';END IF;
ELSIF action='random' THEN SELECT * INTO m FROM iw_quiz_private.matches WHERE course_id=s.course_id AND status='waiting' AND kind='random' AND aided=aid AND seconds=cfg.seconds ORDER BY created_at LIMIT 1;
END IF;
IF m.id IS NULL THEN
INSERT INTO iw_quiz_private.matches(course_id,kind,aided,seconds) VALUES(s.course_id,action,aid,cfg.seconds) RETURNING * INTO m;
INSERT INTO iw_quiz_private.members(match_id,student_id,seat) VALUES(m.id,s.id,0);
ELSE
INSERT INTO iw_quiz_private.members(match_id,student_id,seat) VALUES(m.id,s.id,1);
UPDATE iw_quiz_private.matches SET status='playing' WHERE id=m.id RETURNING * INTO m;
END IF;
ELSIF action='leave' THEN
IF m.id IS NOT NULL THEN UPDATE iw_quiz_private.matches SET status='cancelled' WHERE id=m.id;END IF;m:=NULL;
ELSIF action NOT IN('status','category','answer','history') THEN RAISE EXCEPTION 'INVALID_ACTION';END IF;
IF m.id IS NULL AND action IN('status','history') THEN
SELECT x.* INTO m FROM iw_quiz_private.matches x JOIN iw_quiz_private.members y ON y.match_id=x.id WHERE y.student_id=s.id AND x.course_id=s.course_id AND x.status='finished' ORDER BY x.finished_at DESC LIMIT 1;
END IF;
IF m.id IS NOT NULL AND m.status='playing' THEN
SELECT * INTO me FROM iw_quiz_private.members WHERE match_id=m.id AND student_id=s.id;
IF action='category' THEN
cat:=payload->>'category';IF cat IS NULL OR cat NOT IN('read','write','lights') OR m.round>=6 OR me.seat<>m.round%2 OR EXISTS(SELECT 1 FROM iw_quiz_private.questions WHERE match_id=m.id AND idx=m.round*3) THEN RAISE EXCEPTION 'CATEGORY_NOT_READY';END IF;
i:=m.round*3;
FOR n IN SELECT g FROM generate_series(0,31) g WHERE NOT EXISTS(SELECT 1 FROM iw_quiz_private.questions z WHERE z.match_id=m.id AND z.category=cat AND z.n=g) ORDER BY random() LIMIT 3 LOOP
data:=iw_quiz_private.make_question(cat,n);
INSERT INTO iw_quiz_private.questions(match_id,idx,category,n,question,answer) VALUES(m.id,i,cat,n,data-'answer',data->>'answer');i:=i+1;
END LOOP;
END IF;
SELECT * INTO q FROM iw_quiz_private.questions WHERE match_id=m.id AND idx=me.progress AND idx/3=m.round;
IF q.match_id IS NOT NULL THEN
IF me.deadline IS NULL THEN UPDATE iw_quiz_private.members SET deadline=clock_timestamp()+make_interval(secs=>m.seconds) WHERE match_id=m.id AND student_id=s.id RETURNING * INTO me;END IF;
IF action='answer' AND coalesce((payload->>'idx')::int,-1)<>me.progress THEN RAISE EXCEPTION 'QUESTION_CHANGED';END IF;
IF action='answer' OR me.deadline<=clock_timestamp() THEN
answer:=payload->>'answer';ok:=action='answer' AND me.deadline>clock_timestamp() AND answer IS NOT NULL AND answer=q.answer;
IF action='answer' AND me.deadline>clock_timestamp() AND NOT (q.question->'options' ? coalesce(answer,'')) THEN RAISE EXCEPTION 'INVALID_ANSWER';END IF;
INSERT INTO iw_quiz_private.responses VALUES(m.id,s.id,me.progress,ok);
UPDATE iw_quiz_private.members SET progress=progress+1,score=score+ok::int,deadline=NULL WHERE match_id=m.id AND student_id=s.id RETURNING * INTO me;
END IF;
END IF;
IF (SELECT min(progress) FROM iw_quiz_private.members WHERE match_id=m.id)>=(m.round+1)*3 THEN
UPDATE iw_quiz_private.matches SET round=round+1,status=CASE WHEN round=5 THEN 'finished' ELSE 'playing' END,finished_at=CASE WHEN round=5 THEN clock_timestamp() ELSE NULL END WHERE id=m.id RETURNING * INTO m;
END IF;
END IF;
SELECT coalesce(jsonb_agg(z ORDER BY (z->>'wins')::int DESC,(z->>'points')::int DESC),'[]'::jsonb) INTO board FROM (
SELECT jsonb_build_object('avatar',pr.avatar,'alias',pr.alias,'wins',count(*) FILTER(WHERE mm.score>opp.score),'points',sum(mm.score)) z
FROM iw_quiz_private.matches x JOIN iw_quiz_private.members mm ON mm.match_id=x.id JOIN iw_quiz_private.members opp ON opp.match_id=x.id AND opp.seat<>mm.seat JOIN iw_quiz_private.profiles pr ON pr.student_id=mm.student_id
WHERE x.course_id=s.course_id AND x.status='finished' AND x.finished_at>=date_trunc('week',now() AT TIME ZONE 'Europe/Berlin') AT TIME ZONE 'Europe/Berlin'
GROUP BY pr.avatar,pr.alias ORDER BY count(*) FILTER(WHERE mm.score>opp.score) DESC,sum(mm.score) DESC LIMIT 20) t;
IF m.id IS NULL THEN RETURN jsonb_build_object('state','lobby','avatar',profile.avatar,'alias',profile.alias,'board',board,'seconds',cfg.seconds);END IF;
SELECT * INTO me FROM iw_quiz_private.members WHERE match_id=m.id AND student_id=s.id;
SELECT jsonb_agg(jsonb_build_object('seat',mm.seat,'avatar',pr.avatar,'alias',pr.alias,'progress',mm.progress,'score',CASE WHEN m.status='finished' OR mm.seat=me.seat THEN mm.score ELSE NULL END) ORDER BY mm.seat) INTO members FROM iw_quiz_private.members mm JOIN iw_quiz_private.profiles pr ON pr.student_id=mm.student_id WHERE mm.match_id=m.id;
data:=NULL;
IF m.status='playing' THEN
SELECT * INTO q FROM iw_quiz_private.questions WHERE match_id=m.id AND idx=me.progress AND idx/3=m.round;
IF q.match_id IS NOT NULL THEN
IF me.deadline IS NULL THEN UPDATE iw_quiz_private.members SET deadline=clock_timestamp()+make_interval(secs=>m.seconds) WHERE match_id=m.id AND student_id=s.id RETURNING * INTO me;END IF;
data:=q.question||jsonb_build_object('options',(SELECT jsonb_agg(v ORDER BY md5(s.id::text||m.id::text||q.idx::text||v)) FROM jsonb_array_elements_text(q.question->'options') v),'idx',q.idx);
END IF;
END IF;
IF m.status='finished' THEN SELECT jsonb_agg(jsonb_build_object('idx',r.idx,'prompt',z.question->>'prompt','shown',z.question->>'shown','answer',z.answer,'correct',r.correct) ORDER BY r.idx) INTO feedback FROM iw_quiz_private.responses r JOIN iw_quiz_private.questions z ON z.match_id=r.match_id AND z.idx=r.idx WHERE r.match_id=m.id AND r.student_id=s.id;END IF;
RETURN jsonb_build_object('state',m.status,'code',CASE WHEN m.status='waiting' AND m.kind='invite' THEN m.code END,'seat',me.seat,'round',m.round,'choose',m.status='playing' AND me.seat=m.round%2 AND NOT EXISTS(SELECT 1 FROM iw_quiz_private.questions WHERE match_id=m.id AND idx=m.round*3),'members',members,'question',data,'remaining',CASE WHEN data IS NOT NULL THEN greatest(0,extract(epoch from me.deadline-clock_timestamp())) END,'aided',m.aided,'board',board,'review',feedback,'avatar',profile.avatar,'alias',profile.alias,'seconds',m.seconds);
END $$;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA iw_quiz_private FROM PUBLIC,anon,authenticated;
CREATE FUNCTION public.iw_quiz_teacher(p_course uuid,p_enabled boolean DEFAULT NULL,p_seconds integer DEFAULT NULL) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_quiz_private.teacher(p_course,p_enabled,p_seconds) $$;
CREATE FUNCTION public.iw_quiz_play(p_action text DEFAULT 'status',p_payload jsonb DEFAULT '{}'::jsonb) RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path='' AS $$ SELECT iw_quiz_private.play(p_action,p_payload) $$;
REVOKE ALL ON FUNCTION public.iw_quiz_teacher(uuid,boolean,integer),public.iw_quiz_play(text,jsonb) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION iw_quiz_private.teacher(uuid,boolean,integer),iw_quiz_private.play(text,jsonb),public.iw_quiz_teacher(uuid,boolean,integer),public.iw_quiz_play(text,jsonb) TO authenticated;
COMMIT;