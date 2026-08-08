# JobList54

Mobile-first job list built with Expo / React Native for the assessment brief.

## How to run

```bash
npm install
npx expo start
```

Optional smoke check (filters/sort/imperfect data):

```bash
node scripts/assessment-smoke.js
```

Then:

- press `w` for web, or
- scan the QR code with Expo Go on a phone

For a quick 375px check, open the web version and resize the browser to 375px wide.

## What’s included

- Loads 200 jobs from `data/jobs.json`
- Filter chips: **H1B Sponsor**, **Remote**, **New Grad**, **$120k+**
- Job cards show title, company, location, salary, match score, and an **AI Tailored** badge
- Sorted by highest match score first
- Distinct **loading**, **empty**, and **error** states
- Safe handling for imperfect fields (missing `work_mode`, `salary_min`, etc.)

## What I would do next with more time

- Persist selected filters across reloads
- Add pull-to-refresh and a clearer “clear filters” control
- Improve salary parsing when `salary_min` is missing but the salary string is present
- Add basic accessibility labels for chips and cards
- Light automated checks for filter + sort behavior on imperfect records

## What I intentionally chose not to do (and why)

- **Visual design polish** — the brief says styling is not graded; I kept the UI functional and readable at 375px instead
- **API layer** — local JSON import is allowed and keeps the app simple to run
- **Tests / state-management library** — not graded; React state + `useMemo` was enough for this scope
- **Custom app icons / splash artwork** — removed broken image references so the app starts cleanly without shipping unused branding assets
