/**
 * Smoke tests for assessment requirements against data/jobs.json
 * Mirrors filter/sort logic in app/index.tsx
 */
const fs = require("fs");
const path = require("path");

const jobsPath = path.join(__dirname, "..", "data", "jobs.json");
const jobs = JSON.parse(fs.readFileSync(jobsPath, "utf8"));

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    passed += 1;
    console.log(`  PASS  ${message}`);
  } else {
    failed += 1;
    console.error(`  FAIL  ${message}`);
  }
}

function applyFilters(list, filters) {
  let result = [...list];

  if (filters.h1b) {
    result = result.filter((job) => job.is_h1b_ok === true);
  }
  if (filters.remote) {
    result = result.filter(
      (job) => job.work_mode?.toLowerCase() === "remote"
    );
  }
  if (filters.newGrad) {
    result = result.filter((job) => job.is_new_grad === true);
  }
  if (filters.salary120) {
    result = result.filter(
      (job) =>
        typeof job.salary_min === "number" && job.salary_min >= 120000
    );
  }

  result.sort((a, b) => (b.match_score ?? 0) - (a.match_score ?? 0));
  return result;
}

console.log("\n=== Assessment smoke tests ===\n");

console.log("Data shape");
assert(Array.isArray(jobs), "jobs.json is an array");
assert(jobs.length === 200, `loads 200 jobs (got ${jobs.length})`);

const requiredFields = ["id", "title", "company", "location", "salary", "match_score"];
const missingRequired = jobs.filter((job) =>
  requiredFields.some((field) => job[field] === undefined || job[field] === null)
);
assert(
  missingRequired.length === 0,
  `every job has id/title/company/location/salary/match_score`
);

const missingWorkMode = jobs.filter((job) => !job.work_mode);
assert(
  missingWorkMode.length > 0,
  `dataset includes imperfect records missing work_mode (${missingWorkMode.length})`
);

console.log("\nFilter: H1B Sponsor");
const h1b = applyFilters(jobs, { h1b: true });
assert(h1b.length > 0, `returns results (${h1b.length})`);
assert(
  h1b.every((job) => job.is_h1b_ok === true),
  "only includes is_h1b_ok === true"
);

console.log("\nFilter: Remote (must not crash on missing work_mode)");
let remoteThrew = false;
let remote = [];
try {
  remote = applyFilters(jobs, { remote: true });
} catch (err) {
  remoteThrew = true;
  console.error(err);
}
assert(!remoteThrew, "does not throw when work_mode is missing");
assert(remote.length > 0, `returns remote jobs (${remote.length})`);
assert(
  remote.every((job) => job.work_mode?.toLowerCase() === "remote"),
  "only includes Remote work_mode"
);
assert(
  !remote.some((job) => !job.work_mode),
  "excludes jobs with missing work_mode (no false Remote claims)"
);

console.log("\nFilter: New Grad");
const newGrad = applyFilters(jobs, { newGrad: true });
assert(newGrad.length > 0, `returns results (${newGrad.length})`);
assert(
  newGrad.every((job) => job.is_new_grad === true),
  "only includes is_new_grad === true"
);

console.log("\nFilter: $120k+");
const salary120 = applyFilters(jobs, { salary120: true });
assert(salary120.length > 0, `returns results (${salary120.length})`);
assert(
  salary120.every(
    (job) => typeof job.salary_min === "number" && job.salary_min >= 120000
  ),
  "only includes known salary_min >= 120000"
);
const unknownSalary = jobs.filter(
  (job) => job.salary_min == null || typeof job.salary_min !== "number"
);
assert(
  unknownSalary.length > 0,
  `dataset has jobs without salary_min (${unknownSalary.length})`
);
assert(
  !salary120.some((job) => job.salary_min == null),
  "does not treat missing salary_min as qualifying for $120k+"
);

console.log("\nSort: highest match_score first");
const sorted = applyFilters(jobs, {});
let sortedOk = true;
for (let i = 1; i < sorted.length; i += 1) {
  if ((sorted[i - 1].match_score ?? 0) < (sorted[i].match_score ?? 0)) {
    sortedOk = false;
    break;
  }
}
assert(sortedOk, "default list is sorted by match_score descending");
assert(
  sorted[0].match_score >= sorted[sorted.length - 1].match_score,
  `top score ${sorted[0].match_score} >= bottom ${sorted[sorted.length - 1].match_score}`
);

console.log("\nCombined filters + empty state path");
const tight = applyFilters(jobs, {
  h1b: true,
  remote: true,
  newGrad: true,
  salary120: true,
});
assert(
  Array.isArray(tight),
  `combined filters return an array (${tight.length} results)`
);

console.log("\nCard field fallbacks (imperfect display data)");
function displayTitle(job) {
  return job.title || "Untitled Position";
}
function displayCompany(job) {
  return job.company || "Unknown Company";
}
function displaySalary(job) {
  return job.salary || "Salary not disclosed";
}
function displayMatch(score) {
  if (typeof score !== "number" || Number.isNaN(score)) {
    return "Match unavailable";
  }
  return `⭐ ${score} Match`;
}
assert(
  displayTitle({}) === "Untitled Position",
  'missing title shows "Untitled Position"'
);
assert(
  displayCompany({}) === "Unknown Company",
  'missing company shows "Unknown Company"'
);
assert(
  displaySalary({}) === "Salary not disclosed",
  'missing salary shows "Salary not disclosed"'
);
assert(
  displayMatch(undefined) === "Match unavailable",
  'missing match score shows "Match unavailable"'
);
assert(displayMatch(94) === "⭐ 94 Match", "valid match score formats correctly");

console.log("\n=== Results ===");
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);
process.exit(failed > 0 ? 1 : 0);
