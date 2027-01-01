[README.md](https://github.com/user-attachments/files/37083134/README.md)
# EarlyAlert
# EarlyAlert

Anonymous, mobile-first symptom reporting by pincode (HackTheCure 2026 · Disease Detection & Prevention).

EarlyAlert is an awareness tool — **not** a diagnostic tool. No accounts, no names, no phone numbers, no GPS, and no third-party trackers.

## Tech Stack
- **Frontend:** React + Vite (JavaScript), React Router, plain CSS (no UI library)
- **Backend / Database:** Supabase (Postgres, RLS, `security definer` RPC functions)
- **Hosting:** Vercel (`vercel.json` SPA rewrite included)

## Project Structure
```text
EarlyAlert/
  .env.example
  .env.local          # Local Supabase credentials (gitignored)
  vercel.json         # SPA fallback rewrite to /index.html
  supabase/
    schema.sql        # reports table, indexes, RLS, submit_report & get_area_summary RPCs
    seed.sql          # Demo reports for 800001 (high), 800002 (medium), 800003 (low)
  src/
    main.jsx
    App.jsx
    styles.css
    lib/
      supabase.js     # Supabase client using VITE_* env vars
      device.js       # Anonymous UUID device token stored in LocalStorage
    data/
      symptoms.js     # Symptom keys, labels, tip groups, pincode regex, age/onset options
      tips.js         # Grouped prevention tips + top-3 symptom tip resolver
      strings.js      # Centralized UI text (ready for future Hindi translation)
    components/
      Header.jsx
      PincodeSearch.jsx
      Chip.jsx
      AlertBadge.jsx
      SymptomBars.jsx
      TipsList.jsx
    pages/
      Home.jsx        # /
      Report.jsx      # /report
      Dashboard.jsx   # /area/:pincode
      Tips.jsx        # /tips
      About.jsx       # /about
```

## Setup & Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create a Supabase project and run the schema**
   - Open your Supabase Dashboard → **SQL Editor**.
   - Paste and run [`supabase/schema.sql`](supabase/schema.sql).
   - This locks down direct access to `public.reports` (RLS enabled + direct grants revoked) and exposes only the two RPC functions (`submit_report` and `get_area_summary`) to `anon`.

3. **Optional: Seed demo data (shortly before a demo)**
   - Paste and run [`supabase/seed.sql`](supabase/seed.sql) in the Supabase SQL Editor.
   - Expected alert levels:
     - `800001` → **High alert** (25 reports in last 24h)
     - `800002` → **Medium alert** (12 reports in last 24h)
     - `800003` → **Low alert** (6 reports in last 24h)
     - `800004` → **Not enough data** (0 reports)

4. **Configure environment variables**
   Copy `.env.example` to `.env.local` and fill in your Supabase project values:
   ```text
   VITE_SUPABASE_URL=your_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_or_publishable_key
   ```

5. **Run locally**
   ```bash
   npm run dev
   ```

6. **Lint & build**
   ```bash
   npm run lint
   npm run build
   ```

## Deploy to Vercel
1. Push this `EarlyAlert/` folder as the project root (or set **Root Directory** to `EarlyAlert` in Vercel).
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel **Settings → Environment Variables**.
3. Deploy. `vercel.json` rewrites all routes to `/index.html` so direct links like `/area/800001` work on reload and on second devices.

## ⚙️ n8n Automation

We have integrated n8n for smart alerting:

**High Alert Workflow:**
- When symptom reports in any area cross a set limit
- n8n automatically sends an alert on Telegram / Email
- Helps in faster community response

Workflow file is available in the `/n8n-workflows` folder.

## Verification Checklist
- [ ] Submit a report on `/report` in under 30 seconds on mobile (360 px width).
- [ ] Selecting **Breathing difficulty** immediately displays `"Please get medical help now. Emergency: 112."`.
- [ ] Submitting a second report from the same browser within 24 hours displays `"You have already reported today."`.
- [ ] Direct `SELECT` on `public.reports` using the public anon key is blocked.
- [ ] All four alert levels (`no_data`, `low`, `medium`, `high`) show distinct icon + colour + text label.
- [ ] No symptom bar chart appears below 5 reports in the last 24 hours.
- [ ] Seeded areas display the **Demo data** banner.
- [ ] Direct links (`/area/800001`, `/report`, `/tips`, `/about`) load cleanly on a second device.
# EarlyAlert
