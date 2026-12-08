"use client";

import Link from "next/link";
import { 
  Briefcase, 
  Building2, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  Mail, 
  Phone, 
  FileText 
} from "lucide-react";
import { LanguageSwitcher } from "@/components/shared";

export function PublicJobsFooter() {
  const topCities = [
    { name: "Mumbai", count: "480+" },
    { name: "Delhi NCR", count: "390+" },
    { name: "Bengaluru", count: "310+" },
    { name: "Goa", count: "290+" },
    { name: "Jaipur", count: "210+" },
    { name: "Udaipur", count: "160+" },
    { name: "Hyderabad", count: "180+" },
    { name: "Pune", count: "140+" },
    { name: "Kolkata", count: "130+" },
    { name: "Chandigarh", count: "110+" },
    { name: "Shimla", count: "95+" },
    { name: "Kochi", count: "85+" },
  ];

  const topDepartments = [
    { name: "Executive Chef & Culinary", id: 4 },
    { name: "Front Office & Guest Relations", id: 1 },
    { name: "F&B Service & Bar", id: 3 },
    { name: "Housekeeping Operations", id: 2 },
    { name: "Hotel & Resort Management", id: 13 },
    { name: "IT & Software Technology", id: 14 },
    { name: "Maintenance & Engineering", id: 8 },
    { name: "Events & Banquets", id: 10 },
    { name: "Spa & Wellness Therapy", id: 7 },
    { name: "Sales & Marketing", id: 5 },
    { name: "Security & Safety", id: 9 },
  ];

  const propertyTypes = [
    { name: "5-Star Luxury Resorts", id: 1 },
    { name: "Business & Boutique Hotels", id: 2 },
    { name: "Heritage Palaces & Stays", id: 3 },
    { name: "Fine Dining Restaurants", id: 4 },
    { name: "Cafes & Specialty Bakeries", id: 5 },
    { name: "Travel & Tour Operators", id: 6 },
    { name: "Homestays & Nature Retreats", id: 7 },
  ];

  const companyLinks = [
    { name: "About Yes To Join", href: "/about-us" },
    { name: "Career Advice & Blog", href: "/blogs" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Why Yes To Join?", href: "/why-yestojoin" },
    { name: "Pricing & Plans", href: "/pricing" },
    { name: "Company Details", href: "/company-details" },
    { name: "Careers at Yes To Join", href: "/careers" },
    { name: "Download Mobile App", href: "/download-app" },
    { name: "Partner With Us", href: "/partner-with-us" },
    { name: "Press Releases", href: "/press-release" },
    { name: "Investor Relations", href: "/investor-relations" },
    { name: "CSR & Social Impact", href: "/csr" },
    { name: "Job Posting Policy", href: "/job-posting-policy" },
    { name: "Safety & Fraud Awareness", href: "/safety-fraud-awareness" },
    { name: "FAQs & Knowledge Base", href: "/faqs" },
    { name: "Feedback Studio", href: "/feedback" },
    { name: "Contact Us", href: "/contact-us" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms & Conditions", href: "/terms-and-conditions" },
    { name: "Terms of Use", href: "/terms-of-use" },
    { name: "Cookie Policy", href: "/cookie-policy" },
    { name: "Disclaimer", href: "/disclaimer" },
    { name: "Refund & Cancellation", href: "/refund-cancellation-policy" },
    { name: "Sitemap", href: "/sitemap" },
  ];

  return (
    <footer className="bg-white text-slate-700 border-t border-slate-200/90 pt-12 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Main 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          
          {/* Column 1: Brand, Official Entity & Contacts (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <Link href="/" className="inline-block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/yes-to-join-logo-2-transparent.png"
                  alt="Yes To Join"
                  className="h-10 w-auto object-contain"
                />
              </Link>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed font-normal pr-4">
              India&apos;s specialised employment platform connecting talent with premier employers across hospitality, tourism, travel, aviation, and allied service industries.
            </p>

            {/* Official Corporate Snippet */}
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-[11px] text-slate-600 space-y-1">
              <div className="font-semibold text-slate-800">Revmantra Solutions Private Limited</div>
              <div className="text-slate-500">CIN: U63033DL2017PTC323598</div>
              <div className="text-slate-500">Regd. Office: Dwarka, New Delhi – 110071, India</div>
              <div className="pt-1 flex flex-wrap gap-x-3 gap-y-1 text-slate-700 font-medium">
                <a href="mailto:hello@yestojoin.com" className="inline-flex items-center gap-1 hover:text-accent-600 transition-colors">
                  <Mail className="w-3 h-3 text-accent-500" />
                  <span>hello@yestojoin.com</span>
                </a>
                <a href="tel:+918800842084" className="inline-flex items-center gap-1 hover:text-accent-600 transition-colors">
                  <Phone className="w-3 h-3 text-emerald-600" />
                  <span>+91 8800842084</span>
                </a>
              </div>
            </div>

            {/* Trust points */}
            <div className="space-y-1.5 pt-1 text-xs text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>100% Free Job Search for Candidates</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>Direct Verified Recruiter Connect</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-3.5 h-3.5 text-accent-500 shrink-0" />
                <span>5-Star Hotels, Resorts &amp; Luxury Stays</span>
              </div>
            </div>
          </div>

          {/* Column 2: Popular Cities (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-slate-900 text-sm font-semibold flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-accent-500" />
              <span>Destinations</span>
            </h4>
            <div className="space-y-1 text-xs">
              {topCities.map((c) => (
                <Link
                  key={c.name}
                  href={`/jobs?city=${encodeURIComponent(c.name.toLowerCase())}`}
                  className="text-slate-600 hover:text-accent-600 transition-colors flex items-center justify-between py-0.5 group"
                >
                  <span className="font-medium group-hover:translate-x-0.5 transition-transform">{c.name}</span>
                  <span className="text-[10px] text-slate-400 font-normal">{c.count}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Hotel Departments (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-slate-900 text-sm font-semibold flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-accent-500" />
              <span>Departments</span>
            </h4>
            <ul className="space-y-1 text-xs">
              {topDepartments.map((d) => (
                <li key={d.name}>
                  <Link
                    href={`/jobs?department=${d.id}`}
                    className="text-slate-600 hover:text-accent-600 transition-colors font-medium block py-0.5 hover:translate-x-0.5 transition-transform truncate"
                  >
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Property Types (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-slate-900 text-sm font-semibold flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-accent-500" />
              <span>Property Types</span>
            </h4>
            <ul className="space-y-1 text-xs">
              {propertyTypes.map((p) => (
                <li key={p.name}>
                  <Link
                    href={`/jobs?property_type=${p.id}`}
                    className="text-slate-600 hover:text-accent-600 transition-colors font-medium block py-0.5 hover:translate-x-0.5 transition-transform truncate"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Company, About & Support (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-slate-900 text-sm font-semibold flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-accent-500" />
              <span>About &amp; Support</span>
            </h4>
            <ul className="space-y-1 text-xs">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-slate-600 hover:text-accent-600 transition-colors font-medium block py-0.5 hover:translate-x-0.5 transition-transform truncate"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>


        {/* Quick Candidate & Portal Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-slate-100 text-xs text-slate-500">
          <div className="flex items-center gap-x-5 gap-y-2 flex-wrap font-medium text-slate-600">
            <Link href="/" className="hover:text-accent-600 transition-colors">Home</Link>
            <Link href="/jobs" className="hover:text-accent-600 transition-colors">All Jobs</Link>
            <Link href="/blogs" className="hover:text-accent-600 transition-colors">Career Advice &amp; Blog</Link>
            <Link href="/pricing" className="hover:text-accent-600 transition-colors">Pricing</Link>
            <Link href="/jobs?urgent=true" className="hover:text-accent-600 transition-colors">Urgent Openings</Link>
            <Link href="/jobs?property_type=1" className="hover:text-accent-600 transition-colors">5-Star Resorts</Link>
            <Link href="/login?role=employer" className="hover:text-accent-600 transition-colors">Employer Login</Link>
            <Link href="/login?role=job_seeker" className="hover:text-accent-600 transition-colors">Candidate Login</Link>
            <Link href="/register?role=employer" className="hover:text-accent-600 transition-colors">Post a Job</Link>
            <Link href="/register?role=job_seeker" className="hover:text-accent-600 transition-colors">Candidate Registration</Link>
          </div>

          <span className="text-[11px] text-slate-400 whitespace-nowrap">
            Get. Set. Join.™ — Made for Hospitality Professionals
          </span>
        </div>

        {/* Statutory & Legal Links Row */}
        <div className="pt-4 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-x-4 gap-y-1.5 flex-wrap font-medium text-slate-600">
            {legalLinks.map((item) => (
              <Link key={item.name} href={item.href} className="hover:text-accent-600 transition-colors">
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4 flex-wrap justify-center md:justify-end">
            <LanguageSwitcher variant="light" direction="up" showLabel />
            <div className="text-slate-400 text-center md:text-right font-normal">
              © {new Date().getFullYear()} Revmantra Solutions Private Limited. All rights reserved.
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}

