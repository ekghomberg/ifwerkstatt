-- Info5 online backend, isolated from the existing IW/TW schemas.
-- Student names are deliberately not part of this migration; the authorized
-- name map is imported separately into the teacher-only transfer table.
begin;

create table if not exists public.info5_teachers (
  user_id uuid primary key references auth.users(id) on delete cascade,
  anrede text not null default '',
  name text not null default '',
  chef boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.info5_classes (
  klasse text primary key check (klasse ~ '^[0-9A-ZÄÖÜ][0-9A-ZÄÖÜ-]{0,11}$'),
  owner uuid not null references public.info5_teachers(user_id) on delete restrict,
  modus text not null default 'woche' check (modus in ('woche','frei','tag')),
  start date,
  stationen jsonb not null default '{}'::jsonb,
  angelegt timestamptz not null default now(),
  geaendert timestamptz not null default now(),
  check (modus <> 'woche' or start is not null)
);
create unique index if not exists info5_classes_lower_name on public.info5_classes(lower(klasse));

create table if not exists public.info5_students (
  id uuid primary key default gen_random_uuid(),
  klasse text not null references public.info5_classes(klasse) on update cascade on delete cascade,
  tier text not null check (char_length(tier) between 2 and 30),
  gruppe smallint check (gruppe in (1,2)),
  token uuid unique,
  geraet text,
  aktiv_seit timestamptz,
  erstellt timestamptz not null default now(),
  unique (klasse,tier)
);
create index if not exists info5_students_class on public.info5_students(klasse,gruppe,erstellt);

create table if not exists public.info5_progress (
  kind_id uuid not null references public.info5_students(id) on delete cascade,
  station text not null check (char_length(station) between 1 and 80),
  prog jsonb not null default '{}'::jsonb check (jsonb_typeof(prog)='object' and octet_length(prog::text) <= 150000),
  geaendert timestamptz not null default now(),
  primary key (kind_id,station)
);

create table if not exists public.info5_releases (
  klasse text primary key references public.info5_classes(klasse) on update cascade on delete cascade,
  offen_bis timestamptz,
  zu_bis timestamptz,
  geaendert timestamptz not null default now()
);

create table if not exists public.info5_schedule (
  klasse text not null references public.info5_classes(klasse) on update cascade on delete cascade,
  tag smallint not null check (tag between 1 and 5),
  von time not null,
  min smallint not null check (min between 15 and 180),
  gruppe smallint check (gruppe in (1,2)),
  puffer smallint not null default 5 check (puffer between 0 and 30),
  primary key (klasse,tag,von)
);

create table if not exists public.info5_holidays (
  von date not null,
  bis date not null,
  check (bis >= von),
  primary key (von,bis)
);

create table if not exists public.info5_completions (
  id bigint generated always as identity primary key,
  kind_id uuid not null references public.info5_students(id) on delete cascade,
  klasse text not null,
  tier text not null,
  station text not null,
  fertig_am timestamptz not null,
  note text,
  punkte numeric not null default 0,
  max numeric not null default 0,
  fehlversuche integer not null default 0,
  minuten integer not null default 0,
  snapshot jsonb not null default '{}'::jsonb,
  unique(kind_id,station,fertig_am)
);
create index if not exists info5_completions_class_time on public.info5_completions(klasse,fertig_am desc);

create table if not exists public.info5_teacher_vault (
  user_id uuid primary key references public.info5_teachers(user_id) on delete cascade,
  inhalt text not null,
  geaendert timestamptz not null default now()
);

create table if not exists public.info5_teacher_transfer (
  id integer primary key check (id=1),
  user_id uuid not null references public.info5_teachers(user_id) on delete cascade,
  inhalt jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.info5_teachers enable row level security;
alter table public.info5_classes enable row level security;
alter table public.info5_students enable row level security;
alter table public.info5_progress enable row level security;
alter table public.info5_releases enable row level security;
alter table public.info5_schedule enable row level security;
alter table public.info5_holidays enable row level security;
alter table public.info5_completions enable row level security;
alter table public.info5_teacher_vault enable row level security;
alter table public.info5_teacher_transfer enable row level security;

create or replace function public.info5_ist_lehrkraft() returns boolean
language sql stable security definer set search_path=pg_catalog,public as $$
  select auth.uid() is not null and exists(select 1 from public.info5_teachers t where t.user_id=auth.uid())
$$;
create or replace function public.info5_meine_klasse(p_klasse text) returns boolean
language sql stable security definer set search_path=pg_catalog,public as $$
  select public.info5_ist_lehrkraft() and exists(select 1 from public.info5_classes c where c.klasse=p_klasse and c.owner=auth.uid())
$$;

drop policy if exists info5_teacher_self on public.info5_teachers;
create policy info5_teacher_self on public.info5_teachers for select to authenticated using(user_id=auth.uid());
drop policy if exists info5_teacher_update on public.info5_teachers;
create policy info5_teacher_update on public.info5_teachers for update to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
drop policy if exists info5_classes_owner on public.info5_classes;
create policy info5_classes_owner on public.info5_classes for all to authenticated using(owner=auth.uid() and public.info5_ist_lehrkraft()) with check(owner=auth.uid() and public.info5_ist_lehrkraft());
drop policy if exists info5_students_owner on public.info5_students;
create policy info5_students_owner on public.info5_students for all to authenticated using(public.info5_meine_klasse(klasse)) with check(public.info5_meine_klasse(klasse));
drop policy if exists info5_progress_owner on public.info5_progress;
create policy info5_progress_owner on public.info5_progress for all to authenticated using(exists(select 1 from public.info5_students s where s.id=kind_id and public.info5_meine_klasse(s.klasse))) with check(exists(select 1 from public.info5_students s where s.id=kind_id and public.info5_meine_klasse(s.klasse)));
drop policy if exists info5_releases_owner on public.info5_releases;
create policy info5_releases_owner on public.info5_releases for all to authenticated using(public.info5_meine_klasse(klasse)) with check(public.info5_meine_klasse(klasse));
drop policy if exists info5_schedule_owner on public.info5_schedule;
create policy info5_schedule_owner on public.info5_schedule for all to authenticated using(public.info5_meine_klasse(klasse)) with check(public.info5_meine_klasse(klasse));
drop policy if exists info5_holidays_teacher on public.info5_holidays;
create policy info5_holidays_teacher on public.info5_holidays for all to authenticated using(public.info5_ist_lehrkraft()) with check(public.info5_ist_lehrkraft());
drop policy if exists info5_completions_owner on public.info5_completions;
create policy info5_completions_owner on public.info5_completions for select to authenticated using(public.info5_meine_klasse(klasse));
drop policy if exists info5_vault_owner on public.info5_teacher_vault;
create policy info5_vault_owner on public.info5_teacher_vault for all to authenticated using(user_id=auth.uid() and public.info5_ist_lehrkraft()) with check(user_id=auth.uid() and public.info5_ist_lehrkraft());
drop policy if exists info5_transfer_owner on public.info5_teacher_transfer;
create policy info5_transfer_owner on public.info5_teacher_transfer for all to authenticated using(user_id=auth.uid() and public.info5_ist_lehrkraft()) with check(user_id=auth.uid() and public.info5_ist_lehrkraft());

revoke all on public.info5_teachers,public.info5_classes,public.info5_students,public.info5_progress,public.info5_releases,public.info5_schedule,public.info5_holidays,public.info5_completions,public.info5_teacher_vault,public.info5_teacher_transfer from anon,authenticated;
grant select on public.info5_teachers to authenticated;
grant update(anrede,name) on public.info5_teachers to authenticated;
grant select,insert,update,delete on public.info5_classes,public.info5_students,public.info5_progress,public.info5_releases,public.info5_schedule,public.info5_holidays,public.info5_teacher_vault,public.info5_teacher_transfer to authenticated;
grant select on public.info5_completions to authenticated;
grant usage,select on sequence public.info5_completions_id_seq to authenticated;

revoke all on function public.info5_ist_lehrkraft(),public.info5_meine_klasse(text) from public,anon;
grant execute on function public.info5_ist_lehrkraft(),public.info5_meine_klasse(text) to authenticated;

create or replace function public.info5_klasse_offen(p_klasse text) returns boolean
language plpgsql stable security definer set search_path=pg_catalog,public as $$
declare l timestamp; d date; tm time; wd int; r public.info5_releases%rowtype;
begin
  if not exists(select 1 from public.info5_classes where klasse=p_klasse) then return false; end if;
  select * into r from public.info5_releases where klasse=p_klasse;
  if r.zu_bis>now() then return false; end if;
  if r.offen_bis>now() then return true; end if;
  l:=now() at time zone 'Europe/Berlin'; d:=l::date; tm:=l::time; wd:=extract(isodow from l)::int;
  if exists(select 1 from public.info5_holidays h where d between h.von and h.bis) then return false; end if;
  return exists(select 1 from public.info5_schedule s where s.klasse=p_klasse and s.tag=wd
    and tm >= s.von-make_interval(mins=>s.puffer) and tm < s.von+make_interval(mins=>s.min));
end $$;

create or replace function public.info5_aktuelle_gruppe(p_klasse text) returns smallint
language sql stable security definer set search_path=pg_catalog,public as $$
  select s.gruppe from public.info5_schedule s
  where s.klasse=p_klasse and s.tag=extract(isodow from now() at time zone 'Europe/Berlin')::int
    and (now() at time zone 'Europe/Berlin')::time >= s.von-make_interval(mins=>s.puffer)
    and (now() at time zone 'Europe/Berlin')::time < s.von+make_interval(mins=>s.min)
  order by s.von limit 1
$$;

create or replace function public.info5_offene_klassen(p_klassen text[]) returns text[]
language sql stable security definer set search_path=pg_catalog,public as $$
  select coalesce(array_agg(c.klasse order by c.klasse),'{}'::text[]) from public.info5_classes c
  where c.klasse=any(coalesce(p_klassen,'{}'::text[])) and public.info5_klasse_offen(c.klasse)
$$;

create or replace function public.info5_kind_tiere(p_klasse text,p_geraet text default null) returns jsonb
language plpgsql stable security definer set search_path=pg_catalog,public as $$
declare g smallint;
begin
  g:=public.info5_aktuelle_gruppe(p_klasse);
  return jsonb_build_object('offen',public.info5_klasse_offen(p_klasse),'liste',coalesce((
    select jsonb_agg(jsonb_build_object('tier',s.tier,
      'besetzt',s.token is not null and s.aktiv_seit>now()-interval '90 seconds' and s.geraet is distinct from p_geraet,
      'fremd',s.gruppe is not null and g is not null and s.gruppe<>g) order by s.erstellt,s.id)
    from public.info5_students s where s.klasse=p_klasse),'[]'::jsonb));
end $$;

create or replace function public.info5_kind_neu(p_klasse text,p_tier text,p_geraet text default null) returns jsonb
language plpgsql security definer set search_path=pg_catalog,public as $$
declare v_id uuid; v_token uuid;
begin
  if not public.info5_klasse_offen(p_klasse) then return jsonb_build_object('fehler','zu'); end if;
  if exists(select 1 from public.info5_students where klasse=p_klasse and tier=p_tier) then return jsonb_build_object('fehler','vergeben'); end if;
  insert into public.info5_students(klasse,tier,token,geraet,aktiv_seit) values(p_klasse,left(btrim(p_tier),30),gen_random_uuid(),left(coalesce(p_geraet,''),80),now())
    returning id,token into v_id,v_token;
  return jsonb_build_object('token',v_token,'staende','{}'::jsonb);
exception when unique_violation then return jsonb_build_object('fehler','vergeben');
end $$;

create or replace function public.info5_kind_anmelden(p_klasse text,p_tier text,p_geraet text default null) returns jsonb
language plpgsql security definer set search_path=pg_catalog,public as $$
declare s public.info5_students%rowtype; v_token uuid; v_st jsonb;
begin
  if not public.info5_klasse_offen(p_klasse) then return jsonb_build_object('fehler','zu'); end if;
  select * into s from public.info5_students where klasse=p_klasse and tier=p_tier for update;
  if not found then return jsonb_build_object('fehler','unbekannt'); end if;
  if s.gruppe is not null and public.info5_aktuelle_gruppe(p_klasse) is not null and s.gruppe<>public.info5_aktuelle_gruppe(p_klasse) then return jsonb_build_object('fehler','fremd'); end if;
  if s.token is not null and s.aktiv_seit>now()-interval '90 seconds' and s.geraet is distinct from p_geraet then return jsonb_build_object('fehler','besetzt'); end if;
  v_token:=gen_random_uuid();
  update public.info5_students set token=v_token,geraet=left(coalesce(p_geraet,''),80),aktiv_seit=now() where id=s.id;
  select coalesce(jsonb_object_agg(station,prog),'{}'::jsonb) into v_st from public.info5_progress where kind_id=s.id;
  return jsonb_build_object('token',v_token,'staende',coalesce(v_st,'{}'::jsonb));
end $$;

create or replace function public.info5_kind_speichern(p_token uuid,p_station text,p_prog jsonb) returns boolean
language plpgsql security definer set search_path=pg_catalog,public as $$
declare s public.info5_students%rowtype; old jsonb; fertig numeric; pts numeric; errs int; mins int; mx numeric;
begin
  if p_station is null or char_length(p_station) not between 1 and 80 or p_prog is null or jsonb_typeof(p_prog)<>'object' or octet_length(p_prog::text)>150000 then return false; end if;
  select * into s from public.info5_students where token=p_token and token is not null for update;
  if not found then return false; end if;
  select prog into old from public.info5_progress where kind_id=s.id and station=p_station;
  insert into public.info5_progress(kind_id,station,prog,geaendert) values(s.id,p_station,p_prog,now())
    on conflict(kind_id,station) do update set prog=excluded.prog,geaendert=excluded.geaendert;
  update public.info5_students set aktiv_seit=now() where id=s.id;
  if nullif(p_prog->>'fertig','') is not null and (old is null or old->>'fertig' is distinct from p_prog->>'fertig') then
    begin fertig:= (p_prog->>'fertig')::numeric; exception when others then fertig:=extract(epoch from now())*1000; end;
    select coalesce(sum(case when jsonb_typeof(value)='number' then (value#>>'{}')::numeric else 0 end),0) into pts from jsonb_each(coalesce(p_prog->'punkte','{}'::jsonb));
    select coalesce(sum(case when jsonb_typeof(value)='number' then greatest((value#>>'{}')::numeric,0) else 0 end),0)::int into errs from jsonb_each(coalesce(p_prog->'fehler','{}'::jsonb));
    mins:=greatest(0,round(coalesce(nullif(p_prog->>'aktiv','')::numeric,0)/60000)::int);
    begin mx:=coalesce(nullif(p_prog->'erg'->>'max','')::numeric,0); exception when others then mx:=0; end;
    insert into public.info5_completions(kind_id,klasse,tier,station,fertig_am,note,punkte,max,fehlversuche,minuten,snapshot)
      values(s.id,s.klasse,s.tier,p_station,to_timestamp(fertig/1000),nullif(p_prog->>'lnote',''),pts,mx,errs,mins,p_prog)
      on conflict(kind_id,station,fertig_am) do update set snapshot=excluded.snapshot;
  end if;
  return true;
end $$;

create or replace function public.info5_kind_lebt(p_token uuid,p_geraet text default null) returns boolean
language sql security definer set search_path=pg_catalog,public as $$
  update public.info5_students set aktiv_seit=now(),geraet=left(coalesce(p_geraet,''),80) where token=p_token returning true
$$;
create or replace function public.info5_kind_pause(p_token uuid) returns boolean
language sql security definer set search_path=pg_catalog,public as $$
  update public.info5_students set geraet=null,aktiv_seit=null where token=p_token returning true
$$;
create or replace function public.info5_kind_tschuess(p_token text) returns boolean
language plpgsql security definer set search_path=pg_catalog,public as $$
begin return public.info5_kind_pause(p_token::uuid); exception when invalid_text_representation then return false; end $$;
create or replace function public.info5_kind_abmelden(p_token uuid) returns boolean
language sql security definer set search_path=pg_catalog,public as $$
  update public.info5_students set token=null,geraet=null,aktiv_seit=null where token=p_token returning true
$$;

create or replace function public.info5_plan_alle() returns jsonb
language sql stable security definer set search_path=pg_catalog,public as $$
  select jsonb_build_object(
    'klassen',coalesce((select jsonb_agg(jsonb_build_object('klasse',c.klasse,'modus',c.modus,'start',c.start,'stationen',c.stationen,'lk',jsonb_build_object('anrede',t.anrede,'name',t.name)) order by c.klasse) from public.info5_classes c join public.info5_teachers t on t.user_id=c.owner),'[]'::jsonb),
    'plan',coalesce((select jsonb_agg(jsonb_build_object('klasse',s.klasse,'tag',s.tag,'von',to_char(s.von,'HH24:MI'),'min',s.min,'gruppe',s.gruppe,'puffer',s.puffer) order by s.klasse,s.tag,s.von) from public.info5_schedule s),'[]'::jsonb))
$$;

create or replace function public.info5_klasse_anlegen(p_klasse text,p_modus text,p_start date,p_stunden jsonb) returns boolean
language plpgsql security definer set search_path=pg_catalog,public as $$
begin
  if not public.info5_ist_lehrkraft() or p_modus not in ('woche','frei','tag') then raise exception 'Nur Lehrkräfte dürfen Klassen verwalten'; end if;
  if p_klasse is null or p_klasse !~ '^[0-9A-ZÄÖÜ][0-9A-ZÄÖÜ-]{0,11}$' or p_stunden is null or jsonb_typeof(p_stunden)<>'array' or jsonb_array_length(p_stunden)<1 or jsonb_array_length(p_stunden)>12 then raise exception 'Ungültige Klasse oder Stunden'; end if;
  if exists(select 1 from public.info5_classes where lower(klasse)=lower(p_klasse)) then return false; end if;
  insert into public.info5_classes(klasse,owner,modus,start) values(p_klasse,auth.uid(),p_modus,p_start);
  if exists(select 1 from jsonb_to_recordset(p_stunden) as x(tag int,von time,min int,gruppe smallint) where x.tag not between 1 and 5 or x.von is null or x.min not between 15 and 180 or (x.gruppe is not null and x.gruppe not in (1,2))) then raise exception 'Ungültige Stunde'; end if;
  insert into public.info5_schedule(klasse,tag,von,min,gruppe,puffer) select p_klasse,x.tag,x.von,x.min,x.gruppe,5 from jsonb_to_recordset(p_stunden) as x(tag int,von time,min int,gruppe smallint);
  return true;
exception when unique_violation then return false;
end $$;
create or replace function public.info5_klasse_unterricht(p_klasse text,p_stunden jsonb) returns void
language plpgsql security definer set search_path=pg_catalog,public as $$
begin
  if not public.info5_meine_klasse(p_klasse) or p_stunden is null or jsonb_typeof(p_stunden)<>'array' or jsonb_array_length(p_stunden)<1 or jsonb_array_length(p_stunden)>12 then raise exception 'Nicht berechtigt oder ungültiger Stundenplan'; end if;
  if exists(select 1 from jsonb_to_recordset(p_stunden) as x(tag int,von time,min int,gruppe smallint) where x.tag not between 1 and 5 or x.von is null or x.min not between 15 and 180 or (x.gruppe is not null and x.gruppe not in (1,2))) then raise exception 'Ungültige Stunde'; end if;
  delete from public.info5_schedule where klasse=p_klasse;
  insert into public.info5_schedule(klasse,tag,von,min,gruppe,puffer) select p_klasse,x.tag,x.von,x.min,x.gruppe,5 from jsonb_to_recordset(p_stunden) as x(tag int,von time,min int,gruppe smallint);
end $$;
create or replace function public.info5_klasse_umbenennen(p_klasse text,p_neu text) returns text
language plpgsql security definer set search_path=pg_catalog,public as $$
begin
  if not public.info5_meine_klasse(p_klasse) then raise exception 'Nicht deine Klasse'; end if;
  if p_neu !~ '^[0-9A-ZÄÖÜ][0-9A-ZÄÖÜ-]{0,11}$' then return 'vergeben'; end if;
  if exists(select 1 from public.info5_classes where lower(klasse)=lower(p_neu) and klasse<>p_klasse) then return 'vergeben'; end if;
  update public.info5_classes set klasse=p_neu where klasse=p_klasse;
  return 'ok';
exception when unique_violation then return 'vergeben';
end $$;
create or replace function public.info5_klasse_loeschen(p_klasse text) returns boolean
language plpgsql security definer set search_path=pg_catalog,public as $$
begin
  if not public.info5_meine_klasse(p_klasse) then raise exception 'Nicht deine Klasse'; end if;
  if exists(select 1 from public.info5_progress p join public.info5_students s on s.id=p.kind_id where s.klasse=p_klasse) then return false; end if;
  delete from public.info5_classes where klasse=p_klasse;
  return true;
end $$;
create or replace function public.info5_lehrkraft_profil(p_anrede text,p_name text) returns boolean
language plpgsql security definer set search_path=pg_catalog,public as $$
begin
  if not public.info5_ist_lehrkraft() then return false; end if;
  update public.info5_teachers set anrede=left(btrim(coalesce(p_anrede,'')),20),name=left(btrim(coalesce(p_name,'')),100) where user_id=auth.uid();
  return true;
end $$;
create or replace function public.info5_kollegen() returns jsonb
language sql stable security definer set search_path=pg_catalog,public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id',t.user_id,'anrede',t.anrede,'name',t.name,'email',u.email,'chef',t.chef,'klassen',coalesce((select jsonb_agg(c.klasse order by c.klasse) from public.info5_classes c where c.owner=t.user_id),'[]'::jsonb))), '[]'::jsonb)
  from public.info5_teachers t join auth.users u on u.id=t.user_id where public.info5_ist_lehrkraft()
$$;

revoke all on function public.info5_klasse_offen(text),public.info5_aktuelle_gruppe(text),public.info5_offene_klassen(text[]),public.info5_kind_tiere(text,text),public.info5_kind_neu(text,text,text),public.info5_kind_anmelden(text,text,text),public.info5_kind_speichern(uuid,text,jsonb),public.info5_kind_lebt(uuid,text),public.info5_kind_pause(uuid),public.info5_kind_tschuess(text),public.info5_kind_abmelden(uuid),public.info5_plan_alle(),public.info5_klasse_anlegen(text,text,date,jsonb),public.info5_klasse_unterricht(text,jsonb),public.info5_klasse_umbenennen(text,text),public.info5_klasse_loeschen(text),public.info5_lehrkraft_profil(text,text),public.info5_kollegen() from public,anon,authenticated;
grant execute on function public.info5_offene_klassen(text[]),public.info5_kind_tiere(text,text),public.info5_kind_neu(text,text,text),public.info5_kind_anmelden(text,text,text),public.info5_kind_speichern(uuid,text,jsonb),public.info5_kind_lebt(uuid,text),public.info5_kind_pause(uuid),public.info5_kind_tschuess(text),public.info5_kind_abmelden(uuid),public.info5_plan_alle() to anon,authenticated;
grant execute on function public.info5_klasse_anlegen(text,text,date,jsonb),public.info5_klasse_unterricht(text,jsonb),public.info5_klasse_umbenennen(text,text),public.info5_klasse_loeschen(text),public.info5_lehrkraft_profil(text,text),public.info5_kollegen() to authenticated;

commit;

