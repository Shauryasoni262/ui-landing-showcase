import type {
  PublicJobsFilterParams,
  PublicJobsResponse,
  TrendingJobsData,
} from "../types/publicJobs.types";

const DEMO_TRENDING: TrendingJobsData = {
  totalActiveJobs: 380,
  totalEmployers: 25,
  totalCategories: 8,
  topLocations: [
    { city: "Mumbai", state: "Maharashtra", job_count: 120 },
    { city: "Delhi NCR", state: "Delhi", job_count: 95 },
    { city: "Goa", state: "Goa", job_count: 72 },
    { city: "Bengaluru", state: "Karnataka", job_count: 68 },
  ],
  topDepartments: [
    { id: 4, name: "Executive Chef" },
    { id: 1, name: "Front Office Manager" },
    { id: 2, name: "Housekeeping Supervisor" },
    { id: 3, name: "F&B Associate" },
    { id: 13, name: "Guest Relations" },
    { id: 10, name: "Banquet Manager" },
  ],
};

const DEMO_SUGGESTIONS = [
  "Executive Chef",
  "Sous Chef",
  "Front Office Manager",
  "Housekeeping Supervisor",
  "F&B Service Associate",
  "General Manager",
  "Pastry Chef",
  "Sommelier",
];

export const publicJobsApi = {
  search: async (params: PublicJobsFilterParams = {}): Promise<PublicJobsResponse> => ({
    rows: [],
    total: 0,
    page: 1,
    limit: params.limit ?? 12,
    totalPages: 0,
  }),
  getTrending: async (): Promise<TrendingJobsData> => DEMO_TRENDING,
  suggest: async (q: string): Promise<string[]> => {
    const query = q.trim().toLowerCase();
    return DEMO_SUGGESTIONS.filter((item) => item.toLowerCase().includes(query));
  },
};
