-- =====================================================================
-- Informatik 5 · 29.12.2026: weitere Lehrkräfte (z. B. Kollege mit eigenen 5er-Klassen)
--  - Lehrkraft hat Anrede + Nachname (steht auf den Seiten IHRER Klassen: „Sag Frau Muster Bescheid“)
--  - Konto mit Startpasswort: die Leitung („chef“) legt es in der App unter „Konto“ an (Edge Function lehrkraft-konto) und gibt
--    E-Mail und Startpasswort persönlich weiter. Es geht keine Mail raus. Beim ersten Anmelden legt die Lehrkraft ein eigenes
--    Passwort fest. Derselbe Weg setzt ein vergessenes Passwort neu.
--  - Klasse umbenennen / löschen, solange noch kein Kind gearbeitet hat
--  - Ferien schreibt nur noch die Leitung
-- Bestehende Klassen, Kinder, Stände und Noten bleiben unverändert. Mehrfach ausführbar.
-- =====================================================================
begin;

alter table lehrkraefte add column if not exists anrede text not null default '' check (anrede in ('','Herr','Frau'));
alter table lehrkraefte add column if not exists name text not null default '' check (length(name)<=40);
alter table lehrkraefte add column if not exists chef boolean not null default false;

-- Die bisher einzige Lehrkraft leitet das Ganze
update lehrkraefte set chef=true
  where (select count(*) from lehrkraefte)=1 and name='';

create or replace function ist_chef() returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from lehrkraefte where user_id=auth.uid() and chef) $$;
revoke all on function ist_chef() from public, anon;
grant execute on function ist_chef() to authenticated;

-- Eigenes Profil: Anrede und Name (nicht „chef“)
create or replace function lehrkraft_profil(p_anrede text, p_name text) returns void
language plpgsql security definer set search_path=public as $$
begin
  if not ist_lehrkraft() then raise exception 'Nur für Lehrkräfte'; end if;
  update lehrkraefte set anrede=coalesce(p_anrede,''), name=left(btrim(coalesce(p_name,'')),40) where user_id=auth.uid();
end $$;
revoke all on function lehrkraft_profil(text,text) from public, anon;
grant execute on function lehrkraft_profil(text,text) to authenticated;

-- Übersicht für die Leitung: wer hat ein Konto, welche Klassen, zuletzt angemeldet. Keine Kinder, keine Noten.
create or replace function kollegen() returns json
language plpgsql stable security definer set search_path=public as $$
begin
  if not ist_chef() then raise exception 'Nicht erlaubt'; end if;
  return coalesce((select json_agg(json_build_object('id',l.user_id,'anrede',l.anrede,'name',l.name,'email',u.email,'chef',l.chef,'zuletzt',u.last_sign_in_at,
        'start',coalesce((u.raw_user_meta_data->>'startpasswort')::boolean,false),
        'klassen',coalesce((select json_agg(k.klasse order by k.klasse) from klassen k where k.lehrkraft=l.user_id),'[]'::json)) order by l.chef desc,l.name,u.email)
      from lehrkraefte l join auth.users u on u.id=l.user_id),'[]'::json);
end $$;
revoke all on function kollegen() from public, anon;
grant execute on function kollegen() to authenticated;

-- Nur für die Edge Function (service_role): neues Konto als Lehrkraft eintragen; prüfen, ob ein Konto noch leer ist
create or replace function lehrkraft_eintragen(p_user uuid) returns void
language sql security definer set search_path=public as $$ insert into lehrkraefte(user_id) values(p_user) $$;
create or replace function lehrkraft_art(p_user uuid) returns text
language sql stable security definer set search_path=public as $$
  select case when chef then 'chef' when exists(select 1 from klassen where lehrkraft=p_user) then 'aktiv' else 'leer' end from lehrkraefte where user_id=p_user $$;
revoke all on function lehrkraft_eintragen(uuid), lehrkraft_art(uuid) from public, anon, authenticated;
grant execute on function lehrkraft_eintragen(uuid), lehrkraft_art(uuid) to service_role;

-- Ferien: lesen alle Lehrkräfte, schreiben nur die Leitung (sonst überschreibt ein Gerät mit alter Fassung die Ferien aller)
drop policy if exists l_alles on ferien;
drop policy if exists l_lesen on ferien;
drop policy if exists l_chef on ferien;
create policy l_lesen on ferien for select to authenticated using (ist_lehrkraft());
create policy l_chef on ferien for all to authenticated using (ist_chef()) with check (ist_chef());

-- Umbenennen und Löschen nur, solange noch kein Kind der Klasse gearbeitet hat (danach hängen Noten und Protokoll daran)
create or replace function klasse_unbenutzt(p_klasse text) returns boolean
language sql stable security definer set search_path=public as $$
  select not exists(select 1 from staende s join kinder k on k.id=s.kind_id where k.klasse=p_klasse)
     and not exists(select 1 from abschluesse where klasse=p_klasse) $$;
revoke all on function klasse_unbenutzt(text) from public, anon, authenticated;

create or replace function klasse_loeschen(p_klasse text) returns boolean
language plpgsql security definer set search_path=public as $$
begin
  if not meine_klasse(p_klasse) then raise exception 'Nicht deine Klasse'; end if;
  if not klasse_unbenutzt(p_klasse) then return false; end if;
  delete from kampf_forderung where klasse=p_klasse;
  delete from kampf_regel where klasse=p_klasse;
  delete from freigaben where klasse=p_klasse;
  delete from stundenplan where klasse=p_klasse;
  delete from kinder where klasse=p_klasse;
  delete from klassen where klasse=p_klasse;
  return true;
end $$;

-- Antwort: 'ok' | 'vergeben' | 'benutzt'
create or replace function klasse_umbenennen(p_klasse text, p_neu text) returns text
language plpgsql security definer set search_path=public as $$
begin
  if not meine_klasse(p_klasse) then raise exception 'Nicht deine Klasse'; end if;
  if exists(select 1 from klassen where lower(klasse)=lower(p_neu) and klasse<>p_klasse) then return 'vergeben'; end if;
  if not klasse_unbenutzt(p_klasse) then return 'benutzt'; end if;
  update klassen set klasse=p_neu, geaendert=now() where klasse=p_klasse;
  update stundenplan set klasse=p_neu where klasse=p_klasse;
  update kinder set klasse=p_neu where klasse=p_klasse;
  update freigaben set klasse=p_neu where klasse=p_klasse;
  update kampf_regel set klasse=p_neu where klasse=p_klasse;
  update kampf_kind set klasse=p_neu where klasse=p_klasse;
  return 'ok';
end $$;
revoke all on function klasse_loeschen(text), klasse_umbenennen(text,text) from public, anon;
grant execute on function klasse_loeschen(text), klasse_umbenennen(text,text) to authenticated;

-- Kinderseiten: zu jeder Klasse der Name der Lehrkraft (Anrede + Nachname, wie sie ihn selbst eingetragen hat)
create or replace function plan_alle() returns json
language sql stable security definer set search_path=public as $$
  select json_build_object(
    'klassen',coalesce((select json_agg(json_build_object('klasse',k.klasse,'modus',k.modus,'start',k.start,'stationen',k.stationen,
        'lk',json_build_object('anrede',coalesce(l.anrede,''),'name',coalesce(l.name,''))) order by k.klasse)
      from klassen k left join lehrkraefte l on l.user_id=k.lehrkraft),'[]'::json),
    'plan',coalesce((select json_agg(json_build_object('klasse',s.klasse,'tag',s.tag,'von',to_char(s.von,'HH24:MI'),'min',s.min,'gruppe',s.gruppe) order by s.klasse,s.tag,s.von)
                     from stundenplan s join klassen k on k.klasse=s.klasse),'[]'::json)) $$;

commit;
