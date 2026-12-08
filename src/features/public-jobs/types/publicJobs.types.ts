export interface PublicJobItem {
  id: number;
  title: string;
  experience_min?: number | null;
  experience_max?: number | null;
  salary_min?: number | null;
  salary_max?: number | null;
  salary_frequency?: string;
  role_summary?: string | null;
  requirements?: string | null;
  employer?: {
    id?: number;
    business_name?: string;
    company_name?: string;
    city?: string;
    state?: string;
    logo_url?: string | null;
  };
  locations?: Array<{
    city: string;
    state?: string;
  }>;
  department?: { id: number; name: string };
  employmentType?: { id: number; name: string };
}

export interface PublicJobsFilterParams {
  keyword?: string;
  search?: string;
  limit?: number;
  sort_by?: string;
}

export interface PublicJobsResponse {
  rows: PublicJobItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface TrendingJobsData {
  totalActiveJobs: number;
  totalEmployers?: number;
  totalCategories?: number;
  topLocations: Array<{ city: string; state: string; job_count: number }>;
  topDepartments: Array<{ id: number; name: string }>;
  topSkills?: Array<{ id: number; name: string; job_count: number; category?: string }>;
}
