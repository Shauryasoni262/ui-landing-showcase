/**
 * Landing Page Static Data
 *
 * All content for the landing page is centralized here for easy editing.
 */

import type {
  Testimonial,
  FAQItem,
  FeatureItem,
  StatItem,
  BenefitItem,
  StepItem,
  FooterLinkGroup,
  NavLink,
} from "../types/landing";

/* ── Navigation ──────────────────────────────────────── */

export const NAV_LINKS: NavLink[] = [
  { label: "For Employees", href: "#employees" },
  { label: "For Employers", href: "#employers" },
  { label: "Features", href: "#features" },
  { label: "FAQ", href: "#faq" },
];

/* ── Trust Stats ─────────────────────────────────────── */

export const TRUST_STATS = [
  { label: "Active Candidates", value: "500,000+" },
  { label: "Verified Employers", value: "10,000+" },
  { label: "Jobs Posted", value: "50,000+" },
];

export const PARTNER_LOGOS = [
  "Taj Hotels",
  "Oberoi Group",
  "ITC Hotels",
  "Marriott India",
  "Hyatt India",
  "Lemon Tree",
  "Radisson",
  "The Lalit",
];

/* ── Employee Benefits ───────────────────────────────── */

export const EMPLOYEE_BENEFITS: BenefitItem[] = [
  {
    id: "emp-1",
    icon: "User",
    title: "Professional Profile",
    description: "Showcase your skills, certifications, and hospitality portfolio in one place.",
  },
  {
    id: "emp-2",
    icon: "FileText",
    title: "Secure Resume Control",
    description: "Stay in control. Choose who sees your contact details and salary expectations.",
  },
  {
    id: "emp-3",
    icon: "Target",
    title: "Smart Matching",
    description: "Get matched with roles that fit your skills, location, and salary goals perfectly.",
  },
  {
    id: "emp-4",
    icon: "BarChart",
    title: "Real-Time Updates",
    description: "Follow your application status from shortlist to hire with instant alerts.",
  },
];

/* ── Employer Benefits ───────────────────────────────── */

export const EMPLOYER_BENEFITS: BenefitItem[] = [
  {
    id: "emr-1",
    icon: "Edit3",
    title: "Quick Job Posting",
    description: "Post detailed hospitality jobs in minutes with smart industry-specific templates.",
  },
  {
    id: "emr-2",
    icon: "Search",
    title: "500K+ Candidate Pool",
    description: "Filter by department, skills, and notice period using our advanced search engine.",
  },
  {
    id: "emr-3",
    icon: "ClipboardList",
    title: "Hiring Pipeline",
    description: "Manage applications from shortlist to hire with bulk actions and team notes.",
  },
  {
    id: "emr-4",
    icon: "Unlock",
    title: "Transparent Credits",
    description: "Simple, fair credit system to unlock resumes and contact verified talent.",
  },
];

/* ── How It Works ────────────────────────────────────── */

export const EMPLOYEE_STEPS: StepItem[] = [
  {
    id: "es-1",
    step: 1,
    icon: "User",
    title: "Create Profile",
    description: "Build your hospitality portfolio and highlight your key skills.",
  },
  {
    id: "es-2",
    step: 2,
    icon: "Search",
    title: "Find Jobs",
    description: "Browse roles and apply with your match score in one click.",
  },
  {
    id: "es-3",
    step: 3,
    icon: "Zap",
    title: "Get Hired",
    description: "Track applications and land your dream role faster.",
  },
];

export const EMPLOYER_STEPS: StepItem[] = [
  {
    id: "ems-1",
    step: 1,
    icon: "Edit3",
    title: "Post a Job",
    description: "Create detailed listings with smart requirements in minutes.",
  },
  {
    id: "ems-2",
    step: 2,
    icon: "Users",
    title: "Screen Talent",
    description: "Filter candidates by AI-match scores and industry proficiency.",
  },
  {
    id: "ems-3",
    step: 3,
    icon: "CheckCircle",
    title: "Hire Verified Pros",
    description: "Unlock resumes, interview, and fill your roles fast.",
  },
];

/* ── Sourcing Suite Features ─────────────────────────── */

export const SOURCING_FEATURES = {
  header: {
    badge: "Specialized Sourcing",
    title: "The network your property deserves",
    description: "Connect with verified hospitality professionals across the globe.",
  },
  topCards: [
    {
      id: "ss-1",
      title: "400+ Specialized Channels",
      description: "Reach qualified candidates with one click using our extensive hospitality syndication network.",
      variant: "white",
    },
    {
      id: "ss-2",
      title: "Elite Social Reach",
      description: "Our direct LinkedIn and Indeed integrations prioritize hospitality roles for maximum visibility.",
      variant: "accent",
    },
  ],
  bottomCards: [
    {
      id: "ss-3",
      title: "Passive Sourcing",
      description: "Access a curated database of verified chefs, managers, and staff waiting for the right offer.",
    },
    {
      id: "ss-4",
      title: "Internal Referrals",
      description: "Turn your current team into recruiters with our gamified hospitality referral system.",
    },
    {
      id: "ss-5",
      title: "Careers Site Builder",
      description: "Create stunning, branded career sites that showcase your property's culture effortlessly.",
    },
  ],
};

/* ── Key Features ────────────────────────────────────── */

export const KEY_FEATURES: FeatureItem[] = [
  {
    id: "f-1",
    icon: "Target",
    title: "Smart Match Score",
    description: "AI that scores skill and culture fit for every applicant.",
    tag: "AI Powered",
  },
  {
    id: "f-2",
    icon: "Shield",
    title: "Visibility Control",
    description: "You decide what employers see and when.",
  },
  {
    id: "f-3",
    icon: "FileText",
    title: "Resume Tracking",
    description: "Secure uploads with version history and unlock credits.",
    tag: "Secure",
  },
  {
    id: "f-4",
    icon: "Search",
    title: "Advanced Search",
    description: "Filter by department, notice period, and proficiency.",
  },
  {
    id: "f-5",
    icon: "Bell",
    title: "Real-Time Alerts",
    description: "Stay updated on applications and profile views.",
    tag: "New",
  },
  {
    id: "f-6",
    icon: "BarChart",
    title: "Hiring Analytics",
    description: "Insights into hiring trends and pipeline performance.",
  },
];

/* ── Platform Stats ──────────────────────────────────── */

export const PLATFORM_STATS: StatItem[] = [
  {
    id: "s-1",
    icon: "Users",
    value: 500000,
    suffix: "+",
    label: "Candidates Registered",
  },
  {
    id: "s-2",
    icon: "Hotel",
    value: 10000,
    suffix: "+",
    label: "Employers Onboarded",
  },
  {
    id: "s-3",
    icon: "Mail",
    value: 1000000,
    suffix: "+",
    label: "Applications Processed",
  },
  {
    id: "s-4",
    icon: "CheckCircle",
    value: 95,
    suffix: "%",
    label: "Hiring Success Rate",
  },
];

/* ── Testimonials ────────────────────────────────────── */

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    quote: "Hospitalink transformed our hiring. We went from spending weeks on recruitment to filling roles in under 5 days. The match scores are spot on.",
    name: "Priya Patel",
    role: "HR Director",
    company: "Heritage Grand Hotels",
    initials: "PS",
  },
  {
    id: "t-2",
    quote: "As a chef, I struggled to find the right fit. Hospitalink's smart matching connected me with a luxury resort role within a week. Highly recommended.",
    name: "Rahul Verma",
    role: "Executive Chef",
    company: "The Royal Orchid Resort",
    initials: "RV",
  },
  {
    id: "t-3",
    quote: "The platform is intuitive and professional. We've hired over 50 staff members through Hospitalink and the quality has been outstanding.",
    name: "Anita Desai",
    role: "General Manager",
    company: "Lakeside Hospitality Group",
    initials: "AD",
  },
];

/* ── FAQ ─────────────────────────────────────────────── */

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do I apply for jobs?",
    answer: "Complete your profile, browse roles, and click 'Apply'. Your resume snapshot is sent directly to the employer instantly.",
  },
  {
    id: "faq-2",
    question: "Is Hospitalink free for job seekers?",
    answer: "Yes, searching and applying for jobs is completely free. There are no hidden charges for candidates.",
  },
  {
    id: "faq-3",
    question: "How do employers hire on Hospitalink?",
    answer: "Employers post listings, review AI-match scores, and use credits to unlock resumes and contact verified talent directly.",
  },
  {
    id: "faq-4",
    question: "What is the Smart Match Score?",
    answer: "It's our AI engine that analyzes how well you fit a role based on skills, experience, and salary expectations.",
  },
  {
    id: "faq-5",
    question: "How do I contact candidates?",
    answer: "As an employer, you can unlock a candidate's contact details using credits. One unlock gives you full access to their profile.",
  },
  {
    id: "faq-6",
    question: "Is my personal data safe?",
    answer: "Yes. All data is encrypted. You control exactly what employers see through granular privacy settings.",
  },
];

/* ── Footer ──────────────────────────────────────────── */

export const FOOTER_LINKS: FooterLinkGroup[] = [
  {
    title: "For Employees",
    links: [
      { label: "Find Jobs", href: "/employee/jobs" },
      { label: "Create Profile", href: "/employee/register" },
      { label: "Track Applications", href: "/employee/applications" },
      { label: "Career Resources", href: "#" },
    ],
  },
  {
    title: "For Employers",
    links: [
      { label: "Post Jobs", href: "/employer/jobs/new" },
      { label: "Search Candidates", href: "/employer/candidates" },
      { label: "Pricing Plans", href: "#" },
      { label: "Hiring Guide", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Hospitalink", href: "#" },
      { label: "Contact Us", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];
