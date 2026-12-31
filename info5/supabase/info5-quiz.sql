begin;
-- Klassen-Quiz (08.12.2026): eigene Tabellen, keine Verbindung zu Kindern/Klassen.
-- Es werden nur frei gewählte Spitznamen gespeichert; Räume werden nach einem Tag gelöscht.
-- Zugriff nur über die Funktionen unten (RLS an, keine Richtlinien = kein direkter Tabellenzugriff).
create table if not exists public.info5_quiz_raum(
  code text primary key,
  schluessel uuid not null default gen_random_uuid(),
  titel text not null default '',
  phase text not null default 'warten',
  frage_nr int not null default 0,
  n_fragen int not null default 0,
  frage jsonb,
  frage_start timestamptz,
  dauer int not null default 20,
  richtig int,
  erstellt timestamptz not null default now(),
  aktiv timestamptz not null default now()
);
create table if not exists public.info5_quiz_spieler(
  id uuid primary key default gen_random_uuid(),
  raum text not null references public.info5_quiz_raum(code) on delete cascade,
  name text not null,
  figur text not null default '',
  punkte int not null default 0,
  letzte int not null default 0,
  serie int not null default 0,
  raus boolean not null default false,
  gesehen timestamptz not null default now(),
  erstellt timestamptz not null default now()
);
create unique index if not exists info5_quiz_spieler_name on public.info5_quiz_spieler(raum, lower(name)) where not raus;
create index if not exists info5_quiz_spieler_raum on public.info5_quiz_spieler(raum);
create table if not exists public.info5_quiz_antwort(
  spieler uuid not null references public.info5_quiz_spieler(id) on delete cascade,
  raum text not null references public.info5_quiz_raum(code) on delete cascade,
  frage_nr int not null,
  wahl int not null,
  ms int not null,
  punkte int not null default 0,
  richtig boolean,
  primary key(spieler, frage_nr)
);
create index if not exists info5_quiz_antwort_raum on public.info5_quiz_antwort(raum, frage_nr);
alter table public.info5_quiz_raum enable row level security;
alter table public.info5_quiz_spieler enable row level security;
alter table public.info5_quiz_antwort enable row level security;
revoke all on public.info5_quiz_raum, public.info5_quiz_spieler, public.info5_quiz_antwort from anon, authenticated;

-- Lehrkraft: neuen Raum anlegen
create or replace function public.info5_quiz_neu(p_titel text, p_n int)
returns json language plpgsql security definer set search_path = pg_catalog, public as $$
declare v_code text; v_key uuid;
begin
  delete from info5_quiz_raum where aktiv < now() - interval '1 day';
  loop
    v_code := (100000 + floor(random()*900000))::int::text;
    exit when not exists(select 1 from info5_quiz_raum where code = v_code);
  end loop;
  insert into info5_quiz_raum(code, titel, n_fragen) values (v_code, left(coalesce(p_titel,''),80), greatest(coalesce(p_n,0),0))
    returning schluessel into v_key;
  return json_build_object('code', v_code, 'schluessel', v_key);
end $$;

-- Lehrkraft: Gesamtstand für die Tafel
create or replace function public.info5_quiz_board(p_code text, p_key uuid)
returns json language plpgsql security definer set search_path = pg_catalog, public as $$
declare r info5_quiz_raum; v json;
begin
  select * into r from info5_quiz_raum where code = p_code and schluessel = p_key;
  if not found then return json_build_object('fehlt', true); end if;
  select json_build_object(
    'code', r.code, 'phase', r.phase, 'frage_nr', r.frage_nr, 'dauer', r.dauer, 'richtig', r.richtig,
    'rest_ms', case when r.phase = 'frage' then greatest(0, r.dauer*1000 - floor(extract(epoch from now() - r.frage_start)*1000))::int end,
    'spieler', coalesce((select json_agg(json_build_object('id', s.id, 'name', s.name, 'figur', s.figur, 'punkte', s.punkte,
        'letzte', s.letzte, 'serie', s.serie) order by s.punkte desc, s.erstellt)
      from info5_quiz_spieler s where s.raum = r.code and not s.raus), '[]'::json),
    'antworten', (select count(*) from info5_quiz_antwort a join info5_quiz_spieler s on s.id = a.spieler
      where a.raum = r.code and a.frage_nr = r.frage_nr and not s.raus),
    'verteilung', coalesce((select json_object_agg(w, n) from (select a.wahl w, count(*) n from info5_quiz_antwort a
      where a.raum = r.code and a.frage_nr = r.frage_nr group by a.wahl) x), '{}'::json)
  ) into v;
  return v;
end $$;

-- Lehrkraft: Phase wechseln (warten, intro, frage, rangliste, ende)
create or replace function public.info5_quiz_steuer(p_code text, p_key uuid, p_phase text, p_nr int, p_frage jsonb, p_dauer int)
returns json language plpgsql security definer set search_path = pg_catalog, public as $$
begin
  if p_phase not in ('warten','intro','frage','rangliste','ende') then raise exception 'phase'; end if;
  update info5_quiz_raum set
    phase = p_phase,
    frage_nr = coalesce(p_nr, frage_nr),
    frage = case when p_phase in ('intro','frage') then p_frage else frage end,
    frage_start = case when p_phase = 'frage' then now() else frage_start end,
    dauer = case when p_phase = 'frage' then least(greatest(coalesce(p_dauer, 20), 5), 240) else dauer end,
    richtig = case when p_phase in ('intro','frage') then null else richtig end,
    aktiv = now()
  where code = p_code and schluessel = p_key;
  return public.info5_quiz_board(p_code, p_key);
end $$;

-- Lehrkraft: Frage auflösen und Punkte vergeben (nur einmal pro Frage)
create or replace function public.info5_quiz_aufloesen(p_code text, p_key uuid, p_richtig int)
returns json language plpgsql security definer set search_path = pg_catalog, public as $$
declare r info5_quiz_raum; v_ms numeric;
begin
  select * into r from info5_quiz_raum where code = p_code and schluessel = p_key for update;
  if not found then return json_build_object('fehlt', true); end if;
  if r.phase = 'frage' then
    v_ms := r.dauer * 1000.0;
    update info5_quiz_antwort a set richtig = (a.wahl = p_richtig),
      punkte = case when a.wahl = p_richtig then round(1000 - 500 * least(a.ms, v_ms) / v_ms)::int else 0 end
      where a.raum = r.code and a.frage_nr = r.frage_nr;
    update info5_quiz_spieler s set
      serie = case when x.ok then s.serie + 1 else 0 end,
      letzte = case when x.ok then x.p + least(s.serie * 100, 500) else 0 end,
      punkte = s.punkte + case when x.ok then x.p + least(s.serie * 100, 500) else 0 end
    from (select sp.id, coalesce(a.richtig, false) ok, coalesce(a.punkte, 0) p from info5_quiz_spieler sp
          left join info5_quiz_antwort a on a.spieler = sp.id and a.frage_nr = r.frage_nr where sp.raum = r.code) x
    where s.id = x.id;
    update info5_quiz_raum set phase = 'aufloesung', richtig = p_richtig, aktiv = now() where code = r.code;
  end if;
  return public.info5_quiz_board(p_code, p_key);
end $$;

-- Lehrkraft: Spitznamen entfernen (z. B. unpassender Name)
create or replace function public.info5_quiz_raus(p_code text, p_key uuid, p_id uuid)
returns json language plpgsql security definer set search_path = pg_catalog, public as $$
begin
  update info5_quiz_spieler s set raus = true from info5_quiz_raum r
    where s.id = p_id and s.raum = r.code and r.code = p_code and r.schluessel = p_key;
  return public.info5_quiz_board(p_code, p_key);
end $$;

-- Kind: mit Spitzname beitreten
create or replace function public.info5_quiz_beitreten(p_code text, p_name text, p_figur text)
returns json language plpgsql security definer set search_path = pg_catalog, public as $$
declare r info5_quiz_raum; v_name text := btrim(regexp_replace(coalesce(p_name,''), '\s+', ' ', 'g')); v_id uuid;
begin
  select * into r from info5_quiz_raum where code = p_code;
  if not found then return json_build_object('fehler', 'kein_raum'); end if;
  if r.phase = 'ende' then return json_build_object('fehler', 'vorbei'); end if;
  if char_length(v_name) < 2 or char_length(v_name) > 16 then return json_build_object('fehler', 'laenge'); end if;
  if exists(select 1 from info5_quiz_spieler where raum = r.code and lower(name) = lower(v_name) and not raus) then
    return json_build_object('fehler', 'vergeben'); end if;
  if (select count(*) from info5_quiz_spieler where raum = r.code) >= 60 then return json_build_object('fehler', 'voll'); end if;
  insert into info5_quiz_spieler(raum, name, figur) values (r.code, v_name, left(coalesce(p_figur,''), 20)) returning id into v_id;
  return json_build_object('id', v_id, 'name', v_name);
end $$;

-- Kind: aktueller Stand (wird etwa jede Sekunde abgefragt)
create or replace function public.info5_quiz_status(p_code text, p_id uuid)
returns json language plpgsql security definer set search_path = pg_catalog, public as $$
declare r info5_quiz_raum; s info5_quiz_spieler; a info5_quiz_antwort; v_platz int; v_anz int;
begin
  select * into r from info5_quiz_raum where code = p_code;
  if not found then return json_build_object('fehlt', true); end if;
  select * into s from info5_quiz_spieler where id = p_id and raum = p_code;
  if not found then return json_build_object('fehlt', true); end if;
  if s.raus then return json_build_object('raus', true); end if;
  update info5_quiz_spieler set gesehen = now() where id = s.id and gesehen < now() - interval '15 seconds';
  select * into a from info5_quiz_antwort where spieler = s.id and frage_nr = r.frage_nr;
  select count(*) + 1 into v_platz from info5_quiz_spieler where raum = r.code and not raus and punkte > s.punkte;
  select count(*) into v_anz from info5_quiz_spieler where raum = r.code and not raus;
  return json_build_object(
    'titel', r.titel, 'phase', r.phase, 'frage_nr', r.frage_nr, 'n_fragen', r.n_fragen, 'dauer', r.dauer,
    'frage', case when r.phase in ('intro','frage','aufloesung','rangliste') then r.frage end,
    'rest_ms', case when r.phase = 'frage' then greatest(0, r.dauer*1000 - floor(extract(epoch from now() - r.frage_start)*1000))::int end,
    'richtig', case when r.phase in ('aufloesung','rangliste') then r.richtig end,
    'wahl', a.wahl, 'ok', case when r.phase in ('aufloesung','rangliste') then coalesce(a.richtig, false) end,
    'name', s.name, 'figur', s.figur, 'punkte', s.punkte, 'letzte', s.letzte, 'serie', s.serie, 'platz', v_platz, 'anzahl', v_anz);
end $$;

-- Kind: Antwort abgeben (nur während die Frage läuft, eine Antwort pro Frage)
create or replace function public.info5_quiz_antworten(p_code text, p_id uuid, p_nr int, p_wahl int)
returns json language plpgsql security definer set search_path = pg_catalog, public as $$
declare r info5_quiz_raum; v_ms int;
begin
  select * into r from info5_quiz_raum where code = p_code;
  if not found or r.phase <> 'frage' or r.frage_nr <> p_nr then return json_build_object('ok', false, 'grund', 'zu_spaet'); end if;
  v_ms := floor(extract(epoch from now() - r.frage_start) * 1000)::int;
  if v_ms > r.dauer * 1000 + 1500 then return json_build_object('ok', false, 'grund', 'zu_spaet'); end if;
  if not exists(select 1 from info5_quiz_spieler where id = p_id and raum = p_code and not raus) then
    return json_build_object('ok', false, 'grund', 'fehlt'); end if;
  insert into info5_quiz_antwort(spieler, raum, frage_nr, wahl, ms) values (p_id, p_code, p_nr, p_wahl, greatest(v_ms, 0))
    on conflict do nothing;
  return json_build_object('ok', true);
end $$;

revoke all on function public.info5_quiz_neu(text,int), public.info5_quiz_board(text,uuid), public.info5_quiz_steuer(text,uuid,text,int,jsonb,int),
  public.info5_quiz_aufloesen(text,uuid,int), public.info5_quiz_raus(text,uuid,uuid), public.info5_quiz_beitreten(text,text,text),
  public.info5_quiz_status(text,uuid), public.info5_quiz_antworten(text,uuid,int,int) from public;
grant execute on function public.info5_quiz_neu(text,int), public.info5_quiz_board(text,uuid), public.info5_quiz_steuer(text,uuid,text,int,jsonb,int),
  public.info5_quiz_aufloesen(text,uuid,int), public.info5_quiz_raus(text,uuid,uuid), public.info5_quiz_beitreten(text,text,text),
  public.info5_quiz_status(text,uuid), public.info5_quiz_antworten(text,uuid,int,int) to anon, authenticated;

commit;
