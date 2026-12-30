# EarlyAlert: Product Requirements Document
HackTheCure 2026 | Track: Disease Detection & Prevention

## 0. Instructions for the AI coding assistant
- Build only what this document describes.
- Follow the task order in section 14, one task at a time.
- After each task, explain how to test it.
- Never hardcode keys. Use environment variables.
- Do not add login, GPS, payments or AI diagnosis.

## 1. Product summary
EarlyAlert is a mobile-first web app for anonymous symptom reporting by pincode.
It shows community totals, an alert level and basic prevention tips.
It is an awareness tool, not a diagnostic tool.

## 2. Problem
- Early cases stay invisible because people visit a doctor late.
- Residents cannot tell if similar symptoms are rising nearby.
- Precautions therefore start late.

## 3. Users
- Students checking their school or hostel area
- Parents deciding whether to take extra care
- Community volunteers watching for a rise

## 4. Scope
In scope: report form, area dashboard, alert level, tips, about page.

Out of scope: accounts, names, phone numbers, GPS, consultation, diagnosis, payments.

## 5. Tech stack
- React with Vite (JavaScript)
- React Router
- Supabase (Postgres and RPC functions) via `@supabase/supabase-js`
- Plain CSS, no UI library
- Hosting on Vercel

## 6. Folder structure
```text
earlyalert/  (.env.local, vercel.json)
  supabase/  schema.sql, seed.sql
  src/       main.jsx, App.jsx, styles.css
    lib/         supabase.js, device.js
    data/        symptoms.js, tips.js, strings.js
    components/  Header, PincodeSearch, Chip, AlertBadge, SymptomBars, TipsList (.jsx)
    pages/       Home, Report, Dashboard, Tips, About (.jsx)
```

## 7. Pages and requirements
### 7.1 Home `/`
- Headline: "Spot rising symptoms in your area early"
- Primary button: "Report Symptoms"
- Pincode search with "Check my area" button
- Privacy line: "No name. No phone number. No GPS."

### 7.2 Report `/report`
| Field | Required | Rule |
|---|---|---|
| Pincode | Yes | Regex `^[1-9][0-9]{5}$` |
| Locality | No | Max 60 characters, never displayed |
| Age group | No | 0-12, 13-18, 19-40, 41-60, 60+ |
| Symptoms | Yes | At least one chip selected |
| Started | No | today, 2-3_days, 4_plus_days |

- Show consent text: "My report will be added to public area totals."
- Disable the submit button while the request is running.
- If `breathing` is selected, show at once: "Please get medical help now. Emergency: 112."
- On `ok`, redirect to `/area/:pincode`.
- On `already_reported`, show "You have already reported today."
- On error, keep form values and show "Could not submit. Please try again."

### 7.3 Dashboard `/area/:pincode`
- Alert badge with colour and text label
- Alert message
- Report count for last 24 hours and last 7 days
- Symptom bar chart for last 24 hours, highest first
- Tips for the top 3 symptoms
- Disclaimer: "Self-reported and unverified. Not a diagnosis."
- "Share" button that copies the URL
- "Demo data" banner when `has_demo` is true
- Loading, invalid pincode and network error states

### 7.4 Tips `/tips`
- All tips grouped by symptom type

### 7.5 About `/about`
- How the alert level works
- What data is stored
- Limits of the tool

## 8. Symptom keys
| Key | Label | Tip group |
|---|---|---|
| fever | Fever | fever |
| body_pain | Body pain | fever |
| headache | Headache | fever |
| cough | Cough | respiratory |
| cold | Cold | respiratory |
| sore_throat | Sore throat | respiratory |
| breathing | Breathing difficulty | emergency |
| vomiting | Vomiting | stomach |
| loose_motions | Loose motions | stomach |
| rash | Rash | skin |

## 9. Tips content
- fever: Rest and drink fluids. See a doctor if fever is high or lasts over 2 days. Use mosquito nets and remove standing water. Avoid aspirin and ibuprofen unless a doctor advises.
- respiratory: Cover coughs, wash hands, wear a mask around others, stay home if unwell.
- stomach: Drink safe water and ORS. See a doctor if you cannot keep fluids down or see blood.
- skin: Do not share towels. Get a rash checked, especially with fever.
- emergency: Get medical help now. Call 112.

A doctor should review these tips before public launch.

## 10. Alert logic
- `current`: reports in the last 24 hours
- `baseline`: daily average of the 7 days before that, minimum 3

Check in this order:

| Level | Rule | Message |
|---|---|---|
| no_data | current < 5 | Not enough reports yet to show a trend. |
| high | current >= 20 and current >= 2 x baseline | Reports are rising sharply. Take precautions and see a doctor if unwell. |
| medium | current >= 10 and current >= 1.5 x baseline | Reports are rising. Take basic precautions. |
| low | otherwise | No unusual rise in reports. Keep up normal hygiene. |

These are demo thresholds, not medically validated.

## 11. Database (`supabase/schema.sql`)
```sql
create table public.reports (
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

create index on public.reports (pincode, created_at);
create index on public.reports (device_token, created_at);
alter table public.reports enable row level security;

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

grant execute on function public.submit_report to anon;
grant execute on function public.get_area_summary to anon;
```

## 12. Demo data (`supabase/seed.sql`)
Run this shortly before the demo, because reports older than 24 hours drop out.

```sql
delete from public.reports where is_demo;

insert into public.reports (pincode, symptoms, device_token, is_demo, created_at)
select p.pincode,
       case g % 3
         when 0 then array['fever','headache']
         when 1 then array['fever','body_pain']
         else array['cough','cold']
       end,
       gen_random_uuid(), true, now() - random() * interval '20 hours'
from (values ('800001', 25), ('800002', 12), ('800003', 6)) as p(pincode, total),
     generate_series(1, p.total) as g;
```

Expected result: 800001 is high, 800002 is medium, 800003 is low.

## 13. Frontend contract
`.env.local`:

```text
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_or_publishable_key
```

Calls:

```js
supabase.rpc('submit_report', {
  p_pincode, p_symptoms, p_device_token, p_locality, p_age_group, p_onset
})
supabase.rpc('get_area_summary', { p_pincode })
```

- `device.js`: create `crypto.randomUUID()` once and keep it in LocalStorage.
- `vercel.json`: rewrite all routes to `/index.html` so direct links work.

## 14. Build tasks (3 days)
Day 1
1. Set up Vite, React Router and the folder structure.
2. Run `schema.sql` in Supabase.
3. Build the Report page and connect `submit_report`.

Day 2
4. Build the Dashboard and connect `get_area_summary`.
5. Add alert badge, symptom bars and tips.
6. Add Home, Tips and About pages.

Day 3
7. Add empty, loading and error states.
8. Polish mobile layout.
9. Run `seed.sql`, deploy and record a backup demo video.

## 15. Non-functional requirements
- Works at 360 px width
- Buttons and chips at least 44 px tall
- Alert level never shown by colour alone
- UI text kept in `strings.js` for a future Hindi version
- No analytics or third-party trackers

## 16. Acceptance criteria
- [ ] A report can be submitted in under 30 seconds on a phone.
- [ ] A second report from the same browser within 24 hours is rejected.
- [ ] The public key cannot read the `reports` table directly.
- [ ] All four alert levels display correctly.
- [ ] No symptom breakdown appears below 5 reports.
- [ ] Demo data is clearly labelled.
- [ ] The live link works on a second device.

## 17. Known limits
- Clearing browser storage bypasses the daily limit.
- Reports are unverified and can be faked.
- Next steps: CAPTCHA, server-side rate limits, expert-set thresholds.

## 18. Future scope
- Hindi and English toggle
- Time filters and trend line
- Pincode heat map
- View for local health workers