/**
 * Landing Page Type Definitions
 *
 * All data structures used across landing page components.
 */

/** Testimonial from a user */
export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

/** FAQ item */
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

/** Feature card data */
export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  tag?: string;
}

/** Platform stat counter */
export interface StatItem {
  id: string;
  icon: string;
  value: number;
  suffix: string;
  label: string;
}

/** Benefit card for employee/employer sections */
export interface BenefitItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

/** Step in a workflow */
export interface StepItem {
  id: string;
  step: number;
  icon: string;
  title: string;
  description: string;
}

/** Navigation link */
export interface NavLink {
  label: string;
  href: string;
}

/** Footer link group */
export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}
