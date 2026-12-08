"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface BrandIntroLoaderProps {
  onComplete?: () => void;
  durationMs?: number;
}

export function BrandIntroLoader({
  onComplete,
  durationMs = 4000,
}: BrandIntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const current = Math.min(100, Math.floor((elapsed / durationMs) * 100));
      setProgress(current);

      if (elapsed >= durationMs) {
        clearInterval(interval);
        setTimeout(() => {
          setIsVisible(false);
          onComplete?.();
        }, 300);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [durationMs, onComplete]);

  const handleSkip = () => {
    setIsVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.99, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-[#fffbf8] via-white to-[#fbfaf8] text-slate-900 px-4 select-none overflow-hidden"
        >
          {/* Subtle Ambient Glowing Background Rings (YesToJoin warm amber & orange theme) */}
          <div className="absolute w-[600px] h-[600px] -top-32 -right-32 rounded-full bg-orange-200/35 blur-[130px] pointer-events-none" />
          <div className="absolute w-[500px] h-[500px] -bottom-32 -left-32 rounded-full bg-amber-200/30 blur-[110px] pointer-events-none" />

          {/* Skip Button */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-6 right-6 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-500 hover:text-slate-900 bg-white/90 hover:bg-slate-50 border border-slate-200/90 shadow-2xs transition-all cursor-pointer z-10"
          >
            <span>Skip</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Central Luxury Brand Card */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto">
            {/* Animated Brand Emblem with YesToJoin Monogram */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative mb-5"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#f36c21] to-[#ff8c42] p-0.5 shadow-xl shadow-orange-500/15">
                <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/brand/yes-to-join-monogram-transparent.png"
                    alt="Yes To Join"
                    className="w-11 h-11 object-contain"
                  />
                </div>
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-2 rounded-2xl border border-dashed border-orange-300 pointer-events-none"
              />
            </motion.div>

            {/* Brand Title */}
            <motion.h1
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.45 }}
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-6"
            >
              YesTo<span className="text-[#f36c21]">Join</span>
              <span className="text-[#ff8500]">.</span>
            </motion.h1>

            {/* Progress Bar Container */}
            <div className="w-64 sm:w-72">
              <div className="h-1.5 w-full bg-slate-100 border border-slate-200/80 rounded-full overflow-hidden relative shadow-inner">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#f36c21] via-[#ff8500] to-amber-500 rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>

              {/* Status and Percentage */}
              <div className="flex items-center justify-between text-[11px] font-mono font-medium mt-2.5">
                <span className="text-xs font-medium text-slate-500">
                  {progress < 35
                    ? "Connecting premier venues..."
                    : progress < 75
                    ? "Curating opportunities..."
                    : "Opening YesToJoin..."}
                </span>
                <span className="text-[#f36c21] font-bold">{progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
