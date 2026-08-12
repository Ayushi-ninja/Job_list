import { Job } from "../types/job";

type JobCardProps = {
  job: Job;
};

function formatMatchScore(score: number | null | undefined) {
  if (typeof score !== "number" || Number.isNaN(score)) {
    return "Match unavailable";
  }
  return `⭐ ${score} Match`;
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <article className="job-card">
      <div className="job-card-header">
        <h2 className="job-title">{job.title || "Untitled Position"}</h2>
        <span className="badge">AI Tailored</span>
      </div>

      <p className="job-company">{job.company || "Unknown Company"}</p>
      <p className="job-location">
        {job.location || "Location not specified"}
      </p>

      <div className="job-footer">
        <span className="job-salary">
          {job.salary || "Salary not disclosed"}
        </span>
        <span className="job-match">{formatMatchScore(job.match_score)}</span>
      </div>
    </article>
  );
}
