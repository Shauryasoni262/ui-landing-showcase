"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { Button } from "@/components/ui";
import { Building2 } from "lucide-react";
import Link from "next/link";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 30);
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Explore Jobs", href: "/jobs" },
    { label: "Career Areas", href: "/#career-areas" },
    { label: "Explore Markets", href: "/#markets" },
    { label: "FAQs", href: "/#homepage-faq" },
  ];

  return (
    <motion.nav
      id="landing-navbar"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: easeOutExpo }}
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-slate-100 shadow-[0_4px_30px_rgba(0,0,0,0.04)] h-16"
          : "bg-white/95 backdrop-blur-md border-slate-100/70 shadow-[0_2px_12px_rgba(0,0,0,0.02)] h-20"
      } flex items-center`}
    >
      <div className="mx-auto max-w-[1380px] w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between w-full">
          
          <motion.a
            href="/"
            className="flex items-center relative z-[60] group shrink-0"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/yes-to-join-logo-2-transparent.png"
              alt="Yes To Join"
              className="h-9 sm:h-10 w-auto object-contain group-hover:opacity-90 transition-opacity"
            />
          </motion.a>

          {/* Desktop Nav Links (visible on lg+) */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8 shrink-0">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="relative px-2 py-1 text-sm font-semibold text-slate-600 hover:text-slate-950 transition-colors duration-200 group whitespace-nowrap"
                whileHover={{ y: -0.5 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                {link.label}
                {/* Modern Pill Highlight underline */}
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[2.5px] bg-accent-500 rounded-none transition-all duration-300 group-hover:w-4" />
              </motion.a>
            ))}
          </div>

          {/* Desktop CTAs (visible on lg+) */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-3.5 shrink-0">

            <Link 
              href="/login?role=employer" 
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors py-1.5 px-2.5 rounded-lg hover:bg-slate-100/70 whitespace-nowrap"
            >
              <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>For Employers</span>
            </Link>

            <div className="w-px h-4 bg-slate-200 shrink-0" />

            <Link 
              href="/login"
              className="text-xs font-bold text-slate-600 hover:text-slate-950 transition-colors cursor-pointer tracking-wide px-2 py-1.5 whitespace-nowrap"
            >
              Log In
            </Link>
            <Button
              variant="accent"
              className="font-bold px-4.5 h-8.5 rounded-md shadow-sm cursor-pointer border-none text-xs tracking-wide active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              onClick={() => window.location.href = "/register"}
            >
              Sign Up
            </Button>
          </div>

          {/* Mobile/Tablet Hamburger (visible on < lg) */}
          <motion.button
            id="mobile-menu-toggle"
            className="lg:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 cursor-pointer relative z-[60]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            whileTap={{ scale: 0.9 }}
          >
            <motion.span
              className="h-0.5 w-6 bg-slate-800 rounded-full"
              animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 6.5 : 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="h-0.5 w-6 bg-slate-800 rounded-full"
              animate={{ opacity: mobileOpen ? 0 : 1, x: mobileOpen ? -20 : 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="h-0.5 w-6 bg-slate-800 rounded-full"
              animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -6.5 : 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </div>
      </div>

      {/* Mobile / Tablet Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm lg:hidden z-40"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 0.98 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: easeOutExpo }}
              className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-6 pt-20 pb-8 absolute top-0 left-0 right-0 z-50 overflow-y-auto max-h-[85vh]"
            >
              <div className="space-y-0.5 max-w-md mx-auto">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 + 0.05, duration: 0.3, ease: easeOutExpo }}
                    className="block py-3 text-[15px] font-semibold text-slate-700 hover:text-accent-500 transition-colors border-b border-slate-100 last:border-0"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                  className="flex flex-col gap-2.5 pt-3"
                >

                  <Button
                    variant="outline"
                    className="w-full font-bold border border-slate-200 hover:bg-slate-50 text-slate-800 rounded-none h-11"
                    onClick={() => {
                      setMobileOpen(false);
                      window.location.href = "/login";
                    }}
                  >
                    Log In
                  </Button>
                  <Button
                    variant="accent"
                    className="w-full font-bold rounded-none h-11 border-none text-sm active:scale-[0.98] transition-all"
                    onClick={() => {
                      setMobileOpen(false);
                      window.location.href = "/register";
                    }}
                  >
                    Sign Up
                  </Button>
                  
                  <div className="pt-2 text-center border-t border-slate-100 mt-2">
                    <Link
                      href="/login?role=employer"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 py-1.5"
                    >
                      <Building2 className="w-3.5 h-3.5" />
                      <span>For Employers Portal &rarr;</span>
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

