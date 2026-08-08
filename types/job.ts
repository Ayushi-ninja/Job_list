export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary?: string;
  salary_min?: number | null;
  is_h1b_ok: boolean;
  is_new_grad: boolean;
  match_score: number;
  posted_at: string;
  // Missing on some production-like records
  work_mode?: "Remote" | "Hybrid" | "Onsite" | string;
}
