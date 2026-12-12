BEGIN;
ALTER TABLE iw_quiz_private.matches ADD COLUMN arena text NOT NULL DEFAULT 'mixed' CHECK(arena IN('mixed','wink','morse','binary','caesar','finale'));
CREATE FUNCTION iw_quiz_private.available_arenas(s uuid) RETURNS text[] LANGUAGE sql STABLE SET search_path='' AS $$
SELECT ARRAY['mixed']::text[]
|| CASE WHEN EXISTS(SELECT 1 FROM public.iw_students WHERE id=s AND iw_dashboard_private.done(state)) THEN ARRAY['wink'] ELSE ARRAY[]::text[] END
|| CASE WHEN EXISTS(SELECT 1 FROM iw_levels_private.morse_results WHERE student_id=s AND task_no=24) THEN ARRAY['morse'] ELSE ARRAY[]::text[] END
|| CASE WHEN EXISTS(SELECT 1 FROM iw_binary_private.results WHERE student_id=s AND check_task=10) THEN ARRAY['binary'] ELSE ARRAY[]::text[] END
|| CASE WHEN EXISTS(SELECT 1 FROM iw_caesar_private.results WHERE student_id=s AND exam=10) THEN ARRAY['caesar'] ELSE ARRAY[]::text[] END
|| CASE WHEN EXISTS(SELECT 1 FROM iw_final_private.attempts WHERE student_id=s AND NOT archived AND submitted IS NOT NULL) THEN ARRAY['finale'] ELSE ARRAY[]::text[] END
$$;
REVOKE ALL ON FUNCTION iw_quiz_private.available_arenas(uuid) FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION iw_quiz_private.categories(m uuid)
 RETURNS text[]
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
WITH shared AS (SELECT ARRAY['logic']::text[]
|| CASE WHEN (count(*)=2 OR count(*)=1 AND EXISTS(SELECT 1 FROM iw_quiz_private.matches x WHERE x.id=m AND x.kind='bot')) AND bool_and(iw_dashboard_private.done(s.state)) THEN ARRAY['wink'] ELSE ARRAY[]::text[] END
|| CASE WHEN (count(*)=2 OR count(*)=1 AND EXISTS(SELECT 1 FROM iw_quiz_private.matches x WHERE x.id=m AND x.kind='bot')) AND bool_and(coalesce(mo.task_no=24,false)) THEN ARRAY['morse'] ELSE ARRAY[]::text[] END
|| CASE WHEN (count(*)=2 OR count(*)=1 AND EXISTS(SELECT 1 FROM iw_quiz_private.matches x WHERE x.id=m AND x.kind='bot')) AND bool_and(coalesce(b.check_task=10,false)) THEN ARRAY['read','write','lights'] ELSE ARRAY[]::text[] END
|| CASE WHEN (count(*)=2 OR count(*)=1 AND EXISTS(SELECT 1 FROM iw_quiz_private.matches x WHERE x.id=m AND x.kind='bot')) AND bool_and(coalesce(c.exam=10,false)) THEN ARRAY['caesar'] ELSE ARRAY[]::text[] END
 AS topics FROM iw_quiz_private.members me JOIN public.iw_students s ON s.id=me.student_id
LEFT JOIN iw_levels_private.morse_results mo ON mo.student_id=s.id
LEFT JOIN iw_binary_private.results b ON b.student_id=s.id
LEFT JOIN iw_caesar_private.results c ON c.student_id=s.id
WHERE me.match_id=m)
SELECT CASE x.arena WHEN 'wink' THEN ARRAY(SELECT t FROM unnest(shared.topics) t WHERE t='wink') WHEN 'morse' THEN ARRAY(SELECT t FROM unnest(shared.topics) t WHERE t='morse') WHEN 'binary' THEN ARRAY(SELECT t FROM unnest(shared.topics) t WHERE t IN('read','write','lights')) WHEN 'caesar' THEN ARRAY(SELECT t FROM unnest(shared.topics) t WHERE t='caesar') ELSE shared.topics END FROM shared CROSS JOIN iw_quiz_private.matches x WHERE x.id=m
$function$
;
CREATE OR REPLACE FUNCTION iw_quiz_private.play(action text DEFAULT 'status'::text, payload jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE s public.iw_students; cfg iw_quiz_private.settings; m iw_quiz_private.matches; me iw_quiz_private.members; q iw_quiz_private.questions; profile iw_quiz_private.profiles; aid boolean; cat text; n int; i int; data jsonb; answer text; ok boolean; members jsonb; board jsonb; feedback jsonb; requested_arena text; available text[];
BEGIN
s:=iw_binary_private.student();
available:=iw_quiz_private.available_arenas(s.id);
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
ELSIF action IN('random','invite','join','bot') THEN
IF m.id IS NOT NULL THEN RAISE EXCEPTION 'DUEL_ACTIVE';END IF;
aid:=coalesce((payload->>'aided')::boolean,true);
requested_arena:=coalesce(payload->>'arena','mixed');
IF action<>'join' AND NOT (requested_arena=ANY(available)) THEN RAISE EXCEPTION 'ARENA_LOCKED';END IF;
IF action='join' THEN
SELECT * INTO m FROM iw_quiz_private.matches WHERE course_id=s.course_id AND status='waiting' AND kind='invite' AND code=upper(btrim(payload->>'code')) LIMIT 1;
IF m.id IS NULL THEN RAISE EXCEPTION 'CODE_INVALID';END IF;
IF NOT (m.arena=ANY(available)) THEN RAISE EXCEPTION 'ARENA_LOCKED';END IF;
ELSIF action='random' THEN SELECT * INTO m FROM iw_quiz_private.matches WHERE course_id=s.course_id AND status='waiting' AND kind='random' AND arena=requested_arena AND aided=aid AND seconds=cfg.seconds ORDER BY created_at LIMIT 1;
END IF;
IF m.id IS NULL THEN
INSERT INTO iw_quiz_private.matches(course_id,kind,aided,seconds,arena) VALUES(s.course_id,action,aid,cfg.seconds,requested_arena) RETURNING * INTO m;
INSERT INTO iw_quiz_private.members(match_id,student_id,seat) VALUES(m.id,s.id,0);
IF action='bot' THEN UPDATE iw_quiz_private.matches SET status='playing',bot_difficulty=CASE WHEN payload->>'difficulty' IN ('easy','normal','hard') THEN payload->>'difficulty' ELSE 'normal' END WHERE id=m.id RETURNING * INTO m;END IF;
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
IF action='category' OR (m.kind='bot' AND m.round%2=1 AND NOT EXISTS(SELECT 1 FROM iw_quiz_private.questions WHERE match_id=m.id AND idx=m.round*3)) THEN
IF action='category' THEN cat:=payload->>'category';IF cat IS NULL OR NOT (cat=ANY(iw_quiz_private.categories(m.id))) OR m.round>=6 OR me.seat<>m.round%2 OR EXISTS(SELECT 1 FROM iw_quiz_private.questions WHERE match_id=m.id AND idx=m.round*3) THEN RAISE EXCEPTION 'CATEGORY_NOT_READY';END IF;
ELSE SELECT x INTO cat FROM unnest(iw_quiz_private.categories(m.id)) x ORDER BY random() LIMIT 1; END IF;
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
IF m.kind='bot' THEN UPDATE iw_quiz_private.matches SET bot_score=bot_score+(random()<CASE bot_difficulty WHEN 'easy' THEN 0.40 WHEN 'hard' THEN 0.85 ELSE 0.65 END)::int WHERE id=m.id RETURNING * INTO m;END IF;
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
IF m.id IS NULL THEN RETURN jsonb_build_object('state','lobby','available_arenas',available,'avatar',profile.avatar,'alias',profile.alias,'board',board,'seconds',cfg.seconds);END IF;
SELECT * INTO me FROM iw_quiz_private.members WHERE match_id=m.id AND student_id=s.id;
SELECT jsonb_agg(jsonb_build_object('seat',mm.seat,'avatar',pr.avatar,'alias',pr.alias,'progress',mm.progress,'score',CASE WHEN m.status='finished' OR mm.seat=me.seat THEN mm.score ELSE NULL END) ORDER BY mm.seat) INTO members FROM iw_quiz_private.members mm JOIN iw_quiz_private.profiles pr ON pr.student_id=mm.student_id WHERE mm.match_id=m.id;
IF m.kind='bot' THEN members:=members||jsonb_build_array(jsonb_build_object('seat',1,'avatar',1,'alias','Computer','progress',me.progress,'score',m.bot_score,'computer',true));END IF;
data:=NULL;
IF m.status='playing' THEN
SELECT * INTO q FROM iw_quiz_private.questions WHERE match_id=m.id AND idx=me.progress AND idx/3=m.round;
IF q.match_id IS NOT NULL THEN
IF me.deadline IS NULL THEN UPDATE iw_quiz_private.members SET deadline=clock_timestamp()+make_interval(secs=>m.seconds) WHERE match_id=m.id AND student_id=s.id RETURNING * INTO me;END IF;
data:=q.question||jsonb_build_object('options',(SELECT jsonb_agg(v ORDER BY md5(s.id::text||m.id::text||q.idx::text||v)) FROM jsonb_array_elements_text(q.question->'options') v),'idx',q.idx);
END IF;
END IF;
IF m.status='finished' THEN SELECT jsonb_agg(jsonb_build_object('idx',r.idx,'prompt',z.question->>'prompt','shown',z.question->>'shown','answer',z.answer,'correct',r.correct) ORDER BY r.idx) INTO feedback FROM iw_quiz_private.responses r JOIN iw_quiz_private.questions z ON z.match_id=r.match_id AND z.idx=r.idx WHERE r.match_id=m.id AND r.student_id=s.id;END IF;
RETURN jsonb_build_object('state',m.status,'arena',m.arena,'available_arenas',available,'kind',m.kind,'difficulty',CASE WHEN m.kind='bot' THEN m.bot_difficulty END,'code',CASE WHEN m.status='waiting' AND m.kind='invite' THEN m.code END,'seat',me.seat,'round',m.round,'choose',m.status='playing' AND me.seat=m.round%2 AND NOT EXISTS(SELECT 1 FROM iw_quiz_private.questions WHERE match_id=m.id AND idx=m.round*3),'members',members,'categories',iw_quiz_private.categories(m.id),'question',data,'remaining',CASE WHEN data IS NOT NULL THEN greatest(0,extract(epoch from me.deadline-clock_timestamp())) END,'aided',m.aided,'board',board,'review',feedback,'avatar',profile.avatar,'alias',profile.alias,'seconds',m.seconds);
END $function$
;
COMMIT;