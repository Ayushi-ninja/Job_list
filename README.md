# JobList54

live demo : joblist1.netlify.app

Mobile-first job list built with **Next.js**, using the provided `jobs.json` data.

## How to run the project

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To verify the 375px layout, resize the browser to 375px wide and confirm there is no horizontal scrolling.

Optional check:

```bash
npm run smoke
```

## What I would do next with more time

- Persist selected filters across reloads
- Add a “Clear filters” action
- Parse salary strings when `salary_min` is missing, without guessing incorrectly
- Improve accessibility labels for chips and cards
- Expand automated coverage for filter combinations and imperfect records

## Anything I intentionally chose not to do, and why

- **Visual polish / custom icons** — the brief says styling is not graded; I focused on correctness and 375px usability instead
- **API layer** — importing `jobs.json` directly is allowed and keeps the project easy to run
- **Extra state libraries / large test suite** — not graded; local React state was enough for this scope
- **Deep salary-string parsing** — with incomplete data, inventing a number risks showing incorrect information, so `$120k+` only uses known `salary_min` values
