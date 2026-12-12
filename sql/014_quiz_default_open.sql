BEGIN;
ALTER TABLE iw_quiz_private.settings ALTER COLUMN enabled SET DEFAULT true;
CREATE FUNCTION iw_quiz_private.completed(s uuid) RETURNS boolean LANGUAGE sql STABLE SET search_path='' AS $$
SELECT EXISTS(SELECT 1 FROM public.iw_students WHERE id=s AND iw_dashboard_private.done(state))
OR EXISTS(SELECT 1 FROM iw_levels_private.morse_results WHERE student_id=s AND task_no=24)
OR EXISTS(SELECT 1 FROM iw_binary_private.results WHERE student_id=s AND check_task=10)
OR EXISTS(SELECT 1 FROM iw_caesar_private.results WHERE student_id=s AND exam=10)
OR EXISTS(SELECT 1 FROM iw_final_private.attempts WHERE student_id=s AND NOT archived AND submitted IS NOT NULL)
$$;
CREATE FUNCTION iw_quiz_private.categories(m uuid) RETURNS text[] LANGUAGE sql STABLE SET search_path='' AS $$
SELECT ARRAY['logic']::text[]
|| CASE WHEN count(*)=2 AND bool_and(iw_dashboard_private.done(s.state)) THEN ARRAY['wink'] ELSE ARRAY[]::text[] END
|| CASE WHEN count(*)=2 AND bool_and(coalesce(mo.task_no=24,false)) THEN ARRAY['morse'] ELSE ARRAY[]::text[] END
|| CASE WHEN count(*)=2 AND bool_and(coalesce(b.check_task=10,false)) THEN ARRAY['read','write','lights'] ELSE ARRAY[]::text[] END
|| CASE WHEN count(*)=2 AND bool_and(coalesce(c.exam=10,false)) THEN ARRAY['caesar'] ELSE ARRAY[]::text[] END
FROM iw_quiz_private.members me JOIN public.iw_students s ON s.id=me.student_id
LEFT JOIN iw_levels_private.morse_results mo ON mo.student_id=s.id
LEFT JOIN iw_binary_private.results b ON b.student_id=s.id
LEFT JOIN iw_caesar_private.results c ON c.student_id=s.id
WHERE me.match_id=m
$$;
REVOKE ALL ON FUNCTION iw_quiz_private.completed(uuid),iw_quiz_private.categories(uuid) FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION iw_quiz_private.teacher(c uuid,en boolean DEFAULT NULL,secs integer DEFAULT NULL) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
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
RETURN jsonb_build_object('enabled',coalesce(cfg.enabled,true),'seconds',coalesce(cfg.seconds,30),'waiting',(SELECT count(*) FROM iw_quiz_private.matches WHERE course_id=c AND status='waiting' AND created_at>now()-interval '24 hours'),'playing',(SELECT count(*) FROM iw_quiz_private.matches WHERE course_id=c AND status='playing' AND created_at>now()-interval '24 hours'),'finished',(SELECT count(*) FROM iw_quiz_private.matches WHERE course_id=c AND status='finished'));
END $$;
CREATE OR REPLACE FUNCTION iw_quiz_private.make_question(cat text,n int) RETURNS jsonb LANGUAGE plpgsql IMMUTABLE SET search_path='' AS $$
DECLARE b text:=lpad(n::bit(5)::text,5,'0');a text;opts jsonb;prompt text;shown text;
BEGIN
IF cat='read' THEN prompt:='Welche Zahl zeigt dieser Binärcode?';shown:=b;a:=n::text;opts:=jsonb_build_array(a,((n+1)%32)::text,((n+4)%32)::text,((n+16)%32)::text);
ELSIF cat='write' THEN prompt:='Welcher Binärcode passt zu dieser Zahl?';shown:=n::text;a:=b;opts:=jsonb_build_array(a,((n+1)%32)::bit(5)::text,((n+4)%32)::bit(5)::text,((n+16)%32)::bit(5)::text);
ELSIF cat='lights' THEN prompt:='Wie viele Lampen sind eingeschaltet?';shown:=b;a:=length(replace(b,'0',''))::text;opts:=jsonb_build_array(a,((a::int+1)%6)::text,((a::int+2)%6)::text,((a::int+3)%6)::text);
ELSIF cat='logic' THEN
prompt:='Welche Zahl kommt als Nächstes?'; shown:=format('%s · %s · %s · ?',n,n+2+(n%4),n+2*(2+n%4)); a:=(n+3*(2+n%4))::text;opts:=jsonb_build_array(a,(a::int+1)::text,(a::int-1)::text,(a::int+2)::text);
ELSIF cat IN('wink','morse') THEN
prompt:='Welches Zeichen wird dargestellt?';
IF cat='wink' THEN
a:=chr(65+n);shown:=(ARRAY['SW+S','W+S','NW+S','N+S','S+NE','S+E','S+SE','SW+W','SW+NW','N+E','SW+N','SW+NE','SW+E','SW+SE','W+NW','W+N','W+NE','W+E','W+SE','NW+N','NW+NE','N+SE','NE+E','NE+SE','NW+E','SE+E'])[n+1];opts:=jsonb_build_array(a,chr(65+(n+1)%26),chr(65+(n+5)%26),chr(65+(n+12)%26));
ELSE a:=substr('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',n+1,1);shown:=(ARRAY['.-','-...','-.-.','-..','.','..-.','--.','....','..','.---','-.-','.-..','--','-.','---','.--.','--.-','.-.','...','-','..-','...-','.--','-..-','-.--','--..','-----','.----','..---','...--','....-','.....'])[n+1];opts:=jsonb_build_array(a,substr('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',(n+1)%32+1,1),substr('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',(n+5)%32+1,1),substr('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',(n+12)%32+1,1));
END IF;
ELSIF cat='caesar' THEN
prompt:='Verschlüssele den Buchstaben mit dem angegebenen Schlüssel.';shown:=chr(65+n%26)||' · Schlüssel '+(1+n%5);a:=chr(65+(n%26+1+n%5)%26);opts:=jsonb_build_array(a,chr(65+(n%26+2+n%5)%26),chr(65+(n%26+n%5)%26),chr(65+(n%26+4+n%5)%26));
ELSE RAISE EXCEPTION 'INVALID_CATEGORY';END IF;
RETURN jsonb_build_object('prompt',prompt,'shown',shown,'options',opts,'answer',a,'category',cat);
END $$;
CREATE OR REPLACE FUNCTION iw_quiz_private.play(action text DEFAULT 'status',payload jsonb DEFAULT '{}'::jsonb) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE s public.iw_students; cfg iw_quiz_private.settings; m iw_quiz_private.matches; me iw_quiz_private.members; q iw_quiz_private.questions; profile iw_quiz_private.profiles; aid boolean; cat text; n int; i int; data jsonb; answer text; ok boolean; members jsonb; board jsonb; feedback jsonb;
BEGIN
s:=iw_binary_private.student();
IF NOT iw_quiz_private.completed(s.id) THEN RETURN jsonb_build_object('state','locked','message','Schließe zuerst ein Lernlevel ab.');END IF;
IF EXISTS(SELECT 1 FROM iw_final_private.attempts WHERE student_id=s.id AND NOT archived AND submitted IS NULL AND deadline>clock_timestamp()) OR EXISTS(SELECT 1 FROM iw_caesar_private.results WHERE student_id=s.id AND started AND exam<10) OR EXISTS(SELECT 1 FROM iw_binary_private.results WHERE student_id=s.id AND check_started AND check_task<10) THEN RETURN jsonb_build_object('state','locked','message','Beende zuerst deinen Wissenscheck.');END IF;
PERFORM pg_advisory_xact_lock(hashtextextended(s.course_id::text,9721));
INSERT INTO iw_quiz_private.settings(course_id) VALUES(s.course_id) ON CONFLICT DO NOTHING;
SELECT * INTO cfg FROM iw_quiz_private.settings WHERE course_id=s.course_id;
IF NOT coalesce(cfg.enabled,false) THEN RETURN jsonb_build_object('state','locked','message','Die Lehrkraft hat die Arena für deinen Kurs geschlossen.');END IF;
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
cat:=payload->>'category';IF cat IS NULL OR NOT (cat=ANY(iw_quiz_private.categories(m.id))) OR m.round>=6 OR me.seat<>m.round%2 OR EXISTS(SELECT 1 FROM iw_quiz_private.questions WHERE match_id=m.id AND idx=m.round*3) THEN RAISE EXCEPTION 'CATEGORY_NOT_READY';END IF;
i:=m.round*3;
FOR n IN SELECT g FROM generate_series(0,CASE WHEN cat='wink' THEN 25 ELSE 31 END) g WHERE NOT EXISTS(SELECT 1 FROM iw_quiz_private.questions z WHERE z.match_id=m.id AND z.category=cat AND z.n=g) ORDER BY random() LIMIT 3 LOOP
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
RETURN jsonb_build_object('state',m.status,'code',CASE WHEN m.status='waiting' AND m.kind='invite' THEN m.code END,'seat',me.seat,'round',m.round,'choose',m.status='playing' AND me.seat=m.round%2 AND NOT EXISTS(SELECT 1 FROM iw_quiz_private.questions WHERE match_id=m.id AND idx=m.round*3),'members',members,'categories',iw_quiz_private.categories(m.id),'question',data,'remaining',CASE WHEN data IS NOT NULL THEN greatest(0,extract(epoch from me.deadline-clock_timestamp())) END,'aided',m.aided,'board',board,'review',feedback,'avatar',profile.avatar,'alias',profile.alias,'seconds',m.seconds);
END $$;
COMMIT;