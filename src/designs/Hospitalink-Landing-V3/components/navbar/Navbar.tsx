"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { Button } from "@/components/ui";
import { NAV_LINKS } from "../../data/landingData";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Premium sticky navbar — transparent-to-glass scroll transition,
 * animated underline links, magnetic CTA, polished mobile menu.
 */
export function Navbar({ currentVersion, onCycleVersion }: { currentVersion?: string; onCycleVersion?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 30);
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <motion.nav
      id="landing-navbar"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: easeOutExpo }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-secondary-200/50 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-[4.5rem]">
          {/* Logo */}
          <motion.a
            href="/"
            className="flex items-center relative z-[60]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Image
              src="/brand/spodia-transparent-logo.png"
              alt="Spodia"
              width={120}
              height={36}
              priority
              className="h-5 md:h-7 w-auto object-contain"
            />
          </motion.a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-semibold text-secondary-600 hover:text-secondary-900 transition-colors duration-200 group"
                whileHover={{ y: -1 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                {link.label}
                {/* Animated underline */}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary-500 rounded-full transition-all duration-300 group-hover:w-3/4" />
              </motion.a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            {onCycleVersion && (
              <motion.button
                onClick={onCycleVersion}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="hidden sm:flex items-center justify-center bg-transparent text-secondary-900 w-10 h-10 border border-secondary-200 font-bold text-xs uppercase tracking-widest hover:border-secondary-400 transition-all rounded-sm mr-2"
              >
                {currentVersion?.toUpperCase() || "V1"}
              </motion.button>
            )}
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant="ghost"
                size="md"
                className="font-semibold text-secondary-600 px-5 hover:text-secondary-900"
              >
                Log in
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant="primary"
                size="lg"
                className="font-bold px-7 bg-[#1FA1D9] hover:bg-[#1989b8] text-white shadow-md hover:shadow-lg transition-all rounded-full shadow-[0_8px_25px_rgba(31,161,217,0.25)]"
              >
                Get Started
              </Button>
            </motion.div>
          </div>

          {/* Mobile Hamburger */}
          <motion.button
            id="mobile-menu-toggle"
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 cursor-pointer relative z-[60]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            whileTap={{ scale: 0.9 }}
          >
            <motion.span
              className="h-0.5 w-6 bg-secondary-800 rounded-full"
              animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 8 : 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="h-0.5 w-6 bg-secondary-800 rounded-full"
              animate={{ opacity: mobileOpen ? 0 : 1, x: mobileOpen ? -20 : 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="h-0.5 w-6 bg-secondary-800 rounded-full"
              animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -8 : 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm md:hidden z-40"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: easeOutExpo }}
              className="md:hidden bg-white border-b border-secondary-200 shadow-xl px-6 pt-2 pb-10 relative z-50 overflow-y-auto max-h-[85vh]"
            >
              <div className="space-y-0.5">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 + 0.1, duration: 0.4, ease: easeOutExpo }}
                    className="block py-3.5 text-[15px] font-semibold text-secondary-700 hover:text-primary-600 transition-colors border-b border-secondary-100/50 last:border-0"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.4 }}
                  className="flex flex-col gap-3 pt-5"
                >
                  {onCycleVersion && (
                    <button
                      className="flex items-center justify-between w-full py-4 px-5 rounded-2xl bg-transparent border border-secondary-200 mb-2"
                      onClick={onCycleVersion}
                    >
                      <span className="text-sm font-bold text-secondary-900 uppercase tracking-wide">Version Preview</span>
                      <span className="w-10 h-10 flex items-center justify-center rounded-sm border border-secondary-200 text-xs font-black text-primary-600">
                        {currentVersion?.toUpperCase() || "V1"}
                      </span>
                    </button>
                  )}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="lg"
                      className="flex-1 font-bold text-secondary-700 rounded-2xl border-secondary-200"
                    >
                      Log in
                    </Button>
                    <Button
                      variant="primary"
                      size="lg"
                      className="flex-1 font-bold bg-[#1FA1D9] hover:bg-[#1989b8] text-white rounded-2xl"
                    >
                      Sign Up
                    </Button>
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
