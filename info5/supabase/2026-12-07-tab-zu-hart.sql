-- Informatik 5 + 7 · 07.12.2026: Tab/Fenster zu = Tier wirklich frei
-- Einmal komplett in den Supabase-SQL-Editor kopieren und „Run“ drücken. Gilt für Info5 UND Info7 (gemeinsame Datenbank).
--  1. kind_tschuess(text): Abmelde-Signal beim Schließen per sendBeacon (ohne Vorab-Anfrage des Browsers,
--     kommt dadurch auch beim Schließen des ganzen Browsers fast immer an). Gibt das Tier frei, Fortschritt bleibt.
--  2. „besetzt“ nur noch, wenn in den letzten 90 Sekunden ein Lebenszeichen kam (vorher 4 Minuten).
--     Die Seite meldet sich jetzt alle 20 Sekunden, auch im Hintergrund.
-- Nichts wird gelöscht. Neu laden bleibt ohne Sperre (gleicher Schlüssel holt das Tier zurück).

create or replace function public.kind_tschuess(text) returns void
language plpgsql security definer set search_path=public as $$
declare t uuid;
begin
  begin t := $1::uuid; exception when others then return; end;
  update kinder set geraet=null, aktiv_seit=now()-interval '1 day' where token=t;
end $$;
revoke all on function public.kind_tschuess(text) from public;
grant execute on function public.kind_tschuess(text) to anon, authenticated;

create or replace function public.kind_anmelden(p_klasse text, p_tier text, p_geraet text)
 returns json language plpgsql security definer set search_path to 'public' as $function$
declare k kinder; t uuid;
begin
  if not klasse_offen(p_klasse) then return json_build_object('fehler','zu'); end if;
  select * into k from kinder where klasse=p_klasse and tier=p_tier for update;
  if not found then return json_build_object('fehler','unbekannt'); end if;
  if k.token is not null and k.geraet is not null and k.aktiv_seit > now()-interval '90 seconds' and k.geraet is distinct from p_geraet then
    return json_build_object('fehler','besetzt'); end if;
  t:=gen_random_uuid();
  update kinder set token=t, geraet=p_geraet, aktiv_seit=now() where id=k.id;
  return json_build_object('token',t,'staende',coalesce((select json_object_agg(station,prog) from staende where kind_id=k.id),'{}'::json));
end $function$;

create or replace function public.kind_tiere(p_klasse text)
 returns json language sql stable security definer set search_path to 'public' as $function$
  select json_build_object('offen',klasse_offen(p_klasse),'liste',coalesce((select json_agg(json_build_object(
      'tier',k.tier,'besetzt',(k.token is not null and k.geraet is not null and k.aktiv_seit > now()-interval '90 seconds')) order by k.erstellt)
    from kinder k where k.klasse=p_klasse),'[]'::json)) $function$;

notify pgrst, 'reload schema';
