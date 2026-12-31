-- Zufallskämpfe, Ergänzung 07.12.2026: Abzeichen in der Datenbank, Spielhalle beim Herausfordern
-- Gilt für Info5 und Info7 (gemeinsame Datenbank). Darf mehrfach ausgeführt werden.
-- Ohne diese Datei klappt alles trotzdem: Abzeichen bleiben dann nur im jeweiligen Gerät gespeichert.

alter table kampf_kind add column if not exists abzeichen jsonb not null default '{}'::jsonb;

-- Abzeichen-Stand abgleichen: Zähler nehmen den höheren Wert, „blitz“ (beste Reaktionszeit in ms) den kleineren,
-- „a“ (Siege pro Spiel) je Spiel den höheren Wert. Gibt den gemeinsamen Stand zurück.
create or replace function kampf_abzeichen(p_token uuid, p_daten jsonb) returns jsonb
language plpgsql security definer set search_path=public as $$
declare k kinder; neu jsonb; schl text; wert jsonb; alt jsonb; ik text; iv jsonb; innen jsonb;
begin
  select * into k from kinder where token=p_token;
  if not found then return null; end if;
  insert into kampf_kind(kind_id,klasse) values(k.id,k.klasse) on conflict (kind_id) do nothing;
  select coalesce(abzeichen,'{}'::jsonb) into neu from kampf_kind where kind_id=k.id for update;
  if p_daten is null or jsonb_typeof(p_daten)<>'object' or length(p_daten::text)>3000 then return neu; end if;
  for schl, wert in select * from jsonb_each(p_daten) loop
    continue when schl !~ '^[a-z]{1,12}$';
    alt := neu->schl;
    if jsonb_typeof(wert)='number' then
      if schl='blitz' then
        if wert::numeric>0 and (alt is null or jsonb_typeof(alt)<>'number' or alt::numeric<=0 or wert::numeric<alt::numeric) then
          neu := jsonb_set(neu, array[schl], to_jsonb(least(wert::numeric,99999)));
        end if;
      elsif alt is null or jsonb_typeof(alt)<>'number' or wert::numeric>alt::numeric then
        neu := jsonb_set(neu, array[schl], to_jsonb(least(greatest(wert::numeric,0),100000)));
      end if;
    elsif jsonb_typeof(wert)='object' and schl='a' then
      innen := case when jsonb_typeof(alt)='object' then alt else '{}'::jsonb end;
      for ik, iv in select * from jsonb_each(wert) loop
        continue when ik !~ '^[a-z]{2,12}$' or jsonb_typeof(iv)<>'number';
        if innen->ik is null or (innen->>ik)::numeric < iv::numeric then
          innen := jsonb_set(innen, array[ik], to_jsonb(least(greatest(iv::numeric,0),100000)));
        end if;
      end loop;
      neu := jsonb_set(neu, array['a'], innen);
    end if;
  end loop;
  update kampf_kind set abzeichen=neu where kind_id=k.id;
  return neu;
end $$;
grant execute on function kampf_abzeichen(uuid,jsonb) to anon, authenticated;

-- Herausfordern: bei „Zufall“ (kein Spiel gewählt) nie ein langes Spielhallen-Spiel (Schach, Vier gewinnt) auslosen
create or replace function kampf_fordern(p_token uuid, p_h text, p_art text) returns json
language plpgsql security definer set search_path=public as $$
declare k kinder; r kampf_regel; ziel kampf_kind; meine text[]; spiele text[]; kurz text[]; a text;
begin
  select * into k from kinder where token=p_token;
  if not found then return json_build_object('ok',false); end if;
  select * into r from kampf_regel where klasse=k.klasse;
  if r.klasse is null or not r.an or not coalesce((r.arten->>'platz')::boolean,true) then return json_build_object('ok',false,'grund','aus'); end if;
  if exists(select 1 from kampf_forderung where von=k.id and erstellt>now()-interval '15 seconds' and status='offen') then return json_build_object('ok',false,'grund','warte'); end if;
  select c.* into ziel from kampf_kind c where c.klasse=k.klasse and c.kind_id<>k.id and c.platz_bis>now() and c.kampf is null and kampf_h(c.kind_id)=p_h limit 1;
  if ziel.kind_id is null then return json_build_object('ok',false,'grund','weg'); end if;
  if exists(select 1 from kampf_forderung where an=ziel.kind_id and status='offen' and erstellt>now()-interval '15 seconds') then return json_build_object('ok',false,'grund','besetzt'); end if;
  select arten into meine from kampf_kind where kind_id=k.id;
  spiele := array(select x from unnest(coalesce(meine,'{}')) x where x<>'boss' and x = any(ziel.arten) and coalesce((r.arten->>x)::boolean,true));
  if coalesce(array_length(spiele,1),0)=0 then return json_build_object('ok',false,'grund','spiel'); end if;
  kurz := array(select x from unnest(spiele) x where x not in ('schach','vier'));
  if coalesce(array_length(kurz,1),0)=0 then kurz := spiele; end if;
  a := case when p_art = any(spiele) then p_art else kurz[1+floor(random()*array_length(kurz,1))::int] end;
  insert into kampf_forderung(klasse,von,an,art) values(k.klasse,k.id,ziel.kind_id,a);
  return json_build_object('ok',true,'art',a);
end $$;
grant execute on function kampf_fordern(uuid,text,text) to anon, authenticated;
