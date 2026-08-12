"use client";

import { useEffect, useMemo, useState } from "react";

import jobsData from "../data/jobs.json";
import { Job } from "../types/job";
import JobCard from "../components/JobCard";
import FilterChip from "../components/FilterChip";

export default function HomePage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    h1b: false,
    remote: false,
    newGrad: false,
    salary120: false,
  });

  useEffect(() => {
    try {
      if (!Array.isArray(jobsData)) {
        throw new Error("Jobs data is not a list.");
      }
      setJobs(jobsData as Job[]);
    } catch {
      setError("Unable to load jobs.");
    } finally {
      setLoading(false);
    }
  }, []);

  const filteredJobs = useMemo(() => {
    let result = [...jobs];

    if (filters.h1b) {
      result = result.filter((job) => job.is_h1b_ok === true);
    }

    if (filters.remote) {
      // work_mode is missing on some records — skip those instead of crashing
      result = result.filter(
        (job) => job.work_mode?.toLowerCase() === "remote"
      );
    }

    if (filters.newGrad) {
      result = result.filter((job) => job.is_new_grad === true);
    }

    if (filters.salary120) {
      // Only include jobs with a known salary_min at/above the threshold
      result = result.filter(
        (job) =>
          typeof job.salary_min === "number" && job.salary_min >= 120000
      );
    }

    result.sort((a, b) => (b.match_score ?? 0) - (a.match_score ?? 0));

    return result;
  }, [jobs, filters]);

  const toggleFilter = (key: keyof typeof filters) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (loading) {
    return (
      <main className="page state-page">
        <div className="spinner" aria-hidden="true" />
        <p className="state-message">Loading jobs...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page state-page">
        <h1 className="error-title">Unable to load jobs</h1>
        <p className="state-message">{error}</p>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="container">
        <header className="page-header">
          <h1>Jobs</h1>
          <p>{filteredJobs.length} roles</p>
        </header>

        <div className="filters" role="group" aria-label="Job filters">
          <FilterChip
            title="H1B Sponsor"
            selected={filters.h1b}
            onPress={() => toggleFilter("h1b")}
          />
          <FilterChip
            title="Remote"
            selected={filters.remote}
            onPress={() => toggleFilter("remote")}
          />
          <FilterChip
            title="New Grad"
            selected={filters.newGrad}
            onPress={() => toggleFilter("newGrad")}
          />
          <FilterChip
            title="$120k+"
            selected={filters.salary120}
            onPress={() => toggleFilter("salary120")}
          />
        </div>

        {filteredJobs.length === 0 ? (
          <div className="empty">
            <h2>No jobs found</h2>
            <p className="state-message">Try changing your filters.</p>
          </div>
        ) : (
          <section className="job-list" aria-label="Job results">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
