-- EarlyAlert database schema (Supabase / Postgres)
-- Run this in the Supabase SQL Editor.

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  pincode text not null check (pincode ~ '^[1-9][0-9]{5}$'),
  locality text check (char_length(locality) <= 60),
  age_group text check (age_group in ('0-12','13-18','19-40','41-60','60+')),
  symptoms text[] not null check (
    cardinality(symptoms) between 1 and 10 and
    symptoms <@ array['fever','body_pain','headache','cough','cold',
      'sore_throat','breathing','vomiting','loose_motions','rash']),
  onset text check (onset in ('today','2-3_days','4_plus_days')),
  device_token uuid not null,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists reports_pincode_created_at_idx
  on public.reports (pincode, created_at);
create index if not exists reports_device_token_created_at_idx
  on public.reports (device_token, created_at);

alter table public.reports enable row level security;

-- Lock down direct table access so the public anon key cannot read or write rows directly.
revoke all on table public.reports from anon, authenticated;

create or replace function public.submit_report(
  p_pincode text,
  p_symptoms text[],
  p_device_token uuid,
  p_locality text default null,
  p_age_group text default null,
  p_onset text default null
) returns text
language plpgsql security definer set search_path = public
as $$
begin
  perform pg_advisory_xact_lock(hashtext(p_device_token::text));
  if exists (select 1 from reports
             where device_token = p_device_token
               and created_at > now() - interval '24 hours') then
    return 'already_reported';
  end if;
  insert into reports (pincode, symptoms, device_token, locality, age_group, onset)
  values (p_pincode, array(select distinct unnest(p_symptoms)),
          p_device_token, p_locality, p_age_group, p_onset);
  return 'ok';
end;
$$;

create or replace function public.get_area_summary(p_pincode text)
returns jsonb
language plpgsql stable security definer set search_path = public
as $$
declare
  c24 int; c7 int; base numeric; lvl text; counts jsonb; demo boolean;
begin
  select
    count(*) filter (where created_at > now() - interval '24 hours'),
    count(*) filter (where created_at > now() - interval '7 days'),
    greatest(count(*) filter (
      where created_at <= now() - interval '24 hours') / 7.0, 3),
    coalesce(bool_or(is_demo), false)
  into c24, c7, base, demo
  from reports
  where pincode = p_pincode and created_at > now() - interval '8 days';

  lvl := case
    when c24 < 5 then 'no_data'
    when c24 >= 20 and c24 >= 2 * base then 'high'
    when c24 >= 10 and c24 >= 1.5 * base then 'medium'
    else 'low'
  end;

  if c24 >= 5 then
    select jsonb_object_agg(s, n) into counts
    from (select s, count(*) as n
          from reports r, unnest(r.symptoms) as s
          where r.pincode = p_pincode
            and r.created_at > now() - interval '24 hours'
          group by s) t;
  end if;

  return jsonb_build_object(
    'level', lvl, 'count_24h', c24, 'count_7d', c7,
    'symptoms', coalesce(counts, '{}'::jsonb), 'has_demo', demo);
end;
$$;

grant execute on function public.submit_report(text, text[], uuid, text, text, text) to anon;
grant execute on function public.get_area_summary(text) to anon;
