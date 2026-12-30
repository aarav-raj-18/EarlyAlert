-- EarlyAlert demo seed data
-- Run this shortly before a demo, because reports older than 24 hours drop out.
-- Expected result:
--   800001 -> high   (25 reports in last 24h)
--   800002 -> medium (12 reports in last 24h)
--   800003 -> low    (6 reports in last 24h)
--   800004 -> no_data (0 reports)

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
