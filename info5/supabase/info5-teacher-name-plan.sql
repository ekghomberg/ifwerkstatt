-- Expose the configured Info5 teacher display name with the otherwise anonymous class plan.
create or replace function public.info5_plan_alle() returns jsonb
language sql stable security definer set search_path=pg_catalog,public as $$
  select jsonb_build_object(
    'klassen',coalesce((select jsonb_agg(jsonb_build_object('klasse',c.klasse,'modus',c.modus,'start',c.start,'stationen',c.stationen,'lk',jsonb_build_object('anrede',t.anrede,'name',t.name)) order by c.klasse) from public.info5_classes c join public.info5_teachers t on t.user_id=c.owner),'[]'::jsonb),
    'plan',coalesce((select jsonb_agg(jsonb_build_object('klasse',s.klasse,'tag',s.tag,'von',to_char(s.von,'HH24:MI'),'min',s.min,'gruppe',s.gruppe,'puffer',s.puffer) order by s.klasse,s.tag,s.von) from public.info5_schedule s),'[]'::jsonb))
$$;
