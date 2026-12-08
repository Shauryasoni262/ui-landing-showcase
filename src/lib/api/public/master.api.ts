const DEMO_DEPARTMENTS = [
  { id: 1, name: "Front Office & Guest Relations" },
  { id: 2, name: "Housekeeping Operations" },
  { id: 3, name: "F&B Service & Bar" },
  { id: 4, name: "Executive Chef & Culinary" },
  { id: 5, name: "Sales & Marketing" },
  { id: 7, name: "Spa & Wellness Therapy" },
  { id: 10, name: "Events & Banquets" },
  { id: 13, name: "Hotel & Resort Management" },
];

const DEMO_BLOGS = [
  {
    category: "Career Essentials",
    title: "Build a Hospitality CV That Gets Noticed",
    excerpt:
      "Showcase your guest-service certifications, culinary skills, and operational achievements clearly.",
    slug: "how-to-build-hospitality-resume-5-star-hotels",
  },
  {
    category: "Interview Preparation",
    title: "Prepare for Hospitality Interviews With Confidence",
    excerpt:
      "Practise real scenario examples demonstrating teamwork, guest problem resolution, and service mindset.",
    slug: "how-to-ace-5-star-hotel-interviews",
  },
  {
    category: "Career Growth",
    title: "Explore Career Paths Across Departments",
    excerpt:
      "Understand how roles connect across rooms division, F&B service, revenue, and general hotel management.",
    slug: "culinary-career-progression-commis-to-executive-chef",
  },
];

export const masterDataApi = {
  getDepartments: async () => DEMO_DEPARTMENTS,
  getBlogs: async (limit = 3) => DEMO_BLOGS.slice(0, limit),
};

export const masterApi = masterDataApi;
