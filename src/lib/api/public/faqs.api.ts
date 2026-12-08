export interface PublicFaqItem {
  id: number;
  question: string;
  answer: string;
  category: string;
  category_slug: string;
  target_audience: "all" | "jobseekers" | "employers";
  display_order: number;
  is_active: boolean;
  is_featured: boolean;
  views_count: number;
  helpful_yes: number;
  helpful_no: number;
}

export interface PublicCategoryItem {
  name: string;
  slug: string;
  count: number;
}

export interface PublicFaqResponse {
  faqs: PublicFaqItem[];
  categories: PublicCategoryItem[];
  total: number;
}

const DEMO_FAQS: PublicFaqItem[] = [
  {
    id: 1,
    question: "What is YesToJoin?",
    answer:
      "YesToJoin is a next-generation hospitality job portal made with love in India for the world, connecting hospitality professionals with luxury hotels, resorts, fine dining restaurants, and tourism brands.",
    category: "General & Overview",
    category_slug: "general",
    target_audience: "all",
    display_order: 1,
    is_active: true,
    is_featured: true,
    views_count: 142,
    helpful_yes: 38,
    helpful_no: 1,
  },
  {
    id: 2,
    question: "Is candidate registration and job application free?",
    answer:
      "Yes! Job seekers enjoy 100% free registration, profile creation, and job application access with zero placement fees or hidden charges.",
    category: "Pricing & Plans",
    category_slug: "billing",
    target_audience: "jobseekers",
    display_order: 2,
    is_active: true,
    is_featured: true,
    views_count: 118,
    helpful_yes: 41,
    helpful_no: 0,
  },
  {
    id: 3,
    question: "Can employers post vacancies for free?",
    answer:
      "YesToJoin highlights free job posting for verified hospitality employers, allowing hotels and restaurants to connect directly with hospitality talent.",
    category: "Job Posting & Management",
    category_slug: "employers",
    target_audience: "employers",
    display_order: 3,
    is_active: true,
    is_featured: true,
    views_count: 96,
    helpful_yes: 27,
    helpful_no: 1,
  },
  {
    id: 4,
    question: "Which countries are part of the rollout plan?",
    answer:
      "India is our primary launch focus, followed by South Asia (Nepal, Bangladesh, Bhutan, Sri Lanka) and Southeast Asia (Thailand, Indonesia, Malaysia, Vietnam).",
    category: "General & Overview",
    category_slug: "general",
    target_audience: "all",
    display_order: 4,
    is_active: true,
    is_featured: true,
    views_count: 84,
    helpful_yes: 22,
    helpful_no: 0,
  },
];

const DEMO_CATEGORIES: PublicCategoryItem[] = [
  { name: "General & Overview", slug: "general", count: 2 },
  { name: "Pricing & Plans", slug: "billing", count: 1 },
  { name: "Job Posting & Management", slug: "employers", count: 1 },
];

export const publicFaqsApi = {
  getFaqs: async (): Promise<PublicFaqResponse> => ({
    faqs: DEMO_FAQS,
    categories: DEMO_CATEGORIES,
    total: DEMO_FAQS.length,
  }),
  voteHelpful: async (): Promise<{ success: boolean; message: string }> => ({
    success: true,
    message: "Demo feedback recorded",
  }),
};

export default publicFaqsApi;
