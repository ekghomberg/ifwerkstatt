-- Informatik 5 + 7 · 07.12.2026 (Teil 2): Das eigene Tier ist am selben PC nie „besetzt“.
-- Einmal komplett in den Supabase-SQL-Editor kopieren und „Run“ drücken. Gilt für Info5 UND Info7. Nichts wird gelöscht.
-- Die Tier-Auswahl schickt jetzt die Gerätekennung mit. War das Tier zuletzt an DIESEM PC angemeldet,
-- erscheint es nicht grau (die Anmeldung erlaubt das ohnehin schon). An einem anderen PC: grau höchstens 90 Sekunden.
create or replace function public.kind_tiere(p_klasse text, p_geraet text)
 returns json language sql stable security definer set search_path to 'public' as $function$
  select json_build_object('offen',klasse_offen(p_klasse),'liste',coalesce((select json_agg(json_build_object(
      'tier',k.tier,'besetzt',(k.token is not null and k.geraet is not null and k.aktiv_seit > now()-interval '90 seconds'
                               and k.geraet is distinct from p_geraet)) order by k.erstellt)
    from kinder k where k.klasse=p_klasse),'[]'::json)) $function$;
revoke all on function public.kind_tiere(text,text) from public;
grant execute on function public.kind_tiere(text,text) to anon, authenticated;
notify pgrst, 'reload schema';
