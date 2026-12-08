"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";
import { Magnetic } from "../shared/AnimationPrimitives";

/**
 * V3 Navbar — Floating Pill Design with scroll-shrink logic and mobile menu.
 */
export function V3Navbar({ currentVersion, onCycleVersion }: { currentVersion?: string; onCycleVersion?: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 100);
    });
  }, [scrollY]);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Properties", href: "#properties" },
    { name: "Solutions", href: "#solutions" },
  ];

  return (
    <div className="fixed top-6 inset-x-0 z-50 flex justify-center px-5">
      <motion.nav 
        animate={{
          width: isScrolled ? (typeof window !== 'undefined' && window.innerWidth < 640 ? "92%" : "90%") : "100%",
          maxWidth: isScrolled ? "1000px" : "1152px",
          height: isScrolled ? (typeof window !== 'undefined' && window.innerWidth < 640 ? "48px" : "56px") : (typeof window !== 'undefined' && window.innerWidth < 640 ? "60px" : "72px"),
          paddingLeft: isScrolled ? (typeof window !== 'undefined' && window.innerWidth < 640 ? "12px" : "16px") : "24px",
          paddingRight: isScrolled ? (typeof window !== 'undefined' && window.innerWidth < 640 ? "12px" : "16px") : "24px",
        }}
        className="w-full bg-white/95 backdrop-blur-md rounded-full shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-secondary-100 flex items-center justify-between transition-all duration-500 ease-out relative"
      >
        {/* Logo */}
        <Magnetic strength={0.1}>
          <motion.div 
            animate={{ 
              height: isScrolled ? (typeof window !== 'undefined' && window.innerWidth < 640 ? "18px" : "28px") : (typeof window !== 'undefined' && window.innerWidth < 640 ? "24px" : "40px")
            }}
            className="flex items-center cursor-pointer overflow-hidden"
          >
            <Image
              src="/brand/spodia-transparent-logo.png"
              alt="Spodia"
              width={120}
              height={32}
              className="h-full w-auto object-contain"
              style={{ height: "100%" }}
            />
          </motion.div>
        </Magnetic>

        {/* Links - Hidden on Mobile */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-12">
          {navLinks.map((item) => (
            <Magnetic key={item.name} strength={0.05}>
              <a 
                href={item.href} 
                className="text-sm font-semibold text-secondary-900 hover:text-primary-600 transition-all duration-300 relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-600 transition-all duration-300 group-hover:w-full" />
              </a>
            </Magnetic>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-4 lg:gap-6">
          {onCycleVersion && (
            <Magnetic strength={0.15}>
              <button 
                onClick={onCycleVersion}
                className="hidden sm:flex items-center justify-center bg-transparent text-secondary-900 w-8 h-8 md:w-10 md:h-10 border border-secondary-200 font-bold text-[10px] md:text-xs uppercase tracking-widest hover:border-secondary-400 transition-all rounded-sm"
              >
                {currentVersion?.toUpperCase() || "V3"}
              </button>
            </Magnetic>
          )}
          <div className="lg:hidden">
            <Magnetic strength={0.2}>
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-secondary-900 p-2 hover:bg-secondary-50 rounded-full transition-colors relative z-[60]"
              >
                {isMenuOpen ? <X className="w-5 h-5 md:w-6 md:h-6 stroke-[2]" /> : <Menu className="w-5 h-5 md:w-6 md:h-6 stroke-[1.5]" />}
              </button>
            </Magnetic>
          </div>
          
          <Magnetic strength={0.15}>
            <a 
              href="#contact" 
              className="bg-secondary-900 text-white px-4 md:px-6 lg:px-8 py-2 md:py-3 rounded-full text-xs md:text-sm lg:text-base font-bold hover:bg-secondary-800 transition-all shadow-lg shadow-secondary-900/10 whitespace-nowrap"
            >
              Get Started
            </a>
          </Magnetic>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="absolute top-full left-0 right-0 mt-4 bg-white/98 backdrop-blur-xl rounded-3xl border border-secondary-100 shadow-2xl p-8 lg:hidden z-50 overflow-hidden"
            >
              <div className="flex flex-col gap-6">
                {navLinks.map((item, i) => (
                  <motion.a
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-2xl font-serif font-medium text-secondary-900 flex items-center justify-between group"
                  >
                    {item.name}
                    <ArrowRight className="w-5 h-5 text-primary-500 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
                  </motion.a>
                ))}
                <div className="h-px bg-secondary-100 my-2" />
                {onCycleVersion && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    onClick={onCycleVersion}
                    className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl border-2 border-secondary-200 text-secondary-900 font-bold text-base hover:bg-secondary-50 transition-colors"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-primary-500 animate-pulse" />
                    Switch from {currentVersion?.toUpperCase() || "V3"}
                  </motion.button>
                )}
                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-secondary-900 text-white w-full py-5 rounded-2xl text-center font-bold text-lg shadow-xl shadow-secondary-900/10"
                >
                  Join Spodia Today
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
