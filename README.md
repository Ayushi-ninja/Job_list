# JobList54

Mobile-first job list built with Expo / React Native for the assessment brief.

## How to run the project

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npx expo start
```

3. Open it:

- press `w` for web, or
- scan the QR code with Expo Go on a phone

To check the **375px** requirement, open the web version and resize the browser to 375px wide. Confirm there is no horizontal scrolling on the job list.

Optional smoke check for filters, sort, and imperfect-data handling:

```bash
node scripts/assessment-smoke.js
```

## Decisions I made while implementing

- **Data loading:** I imported `data/jobs.json` directly instead of adding an API. The brief allows either approach, and a local import keeps setup fast and reliable for reviewers.
- **Filtering:** Chips are independent toggles (H1B Sponsor, Remote, New Grad, $120k+). They combine with AND logic so results stay predictable.
- **Imperfect data:** Production-like records are incomplete (e.g. missing `work_mode`, null `salary_min`). I chose not to invent values:
  - Remote only matches jobs where `work_mode` is explicitly `"Remote"`.
  - `$120k+` only includes jobs with a known numeric `salary_min >= 120000`.
  - Cards show clear fallbacks (`Untitled Position`, `Salary not disclosed`, `Match unavailable`) instead of blank or misleading UI.
- **Empty state:** Filters stay visible when no results match, so users can recover without restarting the app.
- **Sorting:** The list is always sorted by highest `match_score` first.
- **Structure:** Kept state local with React hooks (`useState` / `useMemo`) and small presentational components (`JobCard`, `FilterChip`). That was enough for this scope and stayed easy to explain.
- **Mobile-first layout:** Cards use wrapping/shrinking text so title, salary, and badge remain usable at 375px width.

## What I intentionally left out (time constraint)

Given the 3-hour cap, I deliberately skipped work that the brief says is not graded or that would mostly add polish:

- Visual design polish and custom branding/icons
- A backend/API in front of `jobs.json`
- A full test suite or extra state-management library
- Persistence of selected filters
- Deep salary-string parsing when `salary_min` is missing
- Accessibility pass beyond basic readable UI

I prioritized correct filtering/sorting, distinct loading/empty/error states, and honest handling of imperfect data.

## What I would work on next with more time

- Persist filter selections across reloads
- Add pull-to-refresh and a one-tap “Clear filters” control
- Parse salary strings as a fallback when `salary_min` is missing, without guessing incorrectly
- Improve accessibility labels for chips and cards
- Expand automated coverage around filter combinations and edge-case records
- Light performance tuning if the list grows beyond a few hundred jobs
