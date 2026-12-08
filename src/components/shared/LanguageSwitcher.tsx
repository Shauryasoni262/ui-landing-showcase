"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  useTranslation, 
  AVAILABLE_LANGUAGES 
} from "@/lib/contexts/LanguageContext";
import { ChevronDown, Globe, Check, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LanguageSwitcherProps {
  variant?: "light" | "transparent" | "mobile";
  className?: string;
  showLabel?: boolean;
  direction?: "up" | "down";
}

export function LanguageSwitcher({
  variant = "light",
  className = "",
  showLabel = false,
  direction = "down",
}: LanguageSwitcherProps) {
  const { selectedLanguage, changeLanguage, isTranslating } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const currentLang = AVAILABLE_LANGUAGES.find((l) => l.code === selectedLanguage) || AVAILABLE_LANGUAGES[0];

  // Mobile drawer variant (inline full buttons)
  if (variant === "mobile") {
    return (
      <div className={`w-full py-2 notranslate ${className}`}>
        <div className="flex items-center gap-2 mb-2 px-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <Globe className="w-3.5 h-3.5 text-accent-500" />
          <span>Select Language</span>
          {isTranslating && <Loader2 className="w-3 h-3 text-accent-500 animate-spin ml-auto" />}
        </div>
        <div className="grid grid-cols-2 gap-1.5 max-h-56 overflow-y-auto pr-1">
          {AVAILABLE_LANGUAGES.map((lang) => {
            const isActive = selectedLanguage === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  changeLanguage(lang.code);
                }}
                className={`flex items-center gap-2 px-2.5 py-2 rounded-md text-xs font-medium transition-all text-left border cursor-pointer ${
                  isActive
                    ? "bg-accent-50/80 border-accent-300 text-accent-700 font-semibold shadow-xs"
                    : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://flagcdn.com/w40/${lang.flag}.png`}
                  alt=""
                  className="w-4.5 h-3 object-cover rounded-[2px] border border-slate-200 shrink-0"
                />
                <span className="truncate flex-1">{lang.nativeLabel}</span>
                {isActive && <Check className="w-3 h-3 text-accent-600 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const isTransparent = variant === "transparent";

  return (
    <div className={`relative inline-block text-left notranslate ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        title={`Change Language (Current: ${currentLang.nativeLabel})`}
        className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg text-xs font-semibold select-none transition-all cursor-pointer h-8 sm:h-9 shadow-2xs active:scale-95 ${
          isTransparent
            ? "border border-slate-200/80 bg-white/80 hover:bg-white text-slate-700 backdrop-blur-md hover:border-slate-300"
            : "border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:border-slate-300"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://flagcdn.com/w40/${currentLang.flag}.png`}
          alt={currentLang.label}
          className="w-4 h-2.5 sm:w-4.5 sm:h-3 object-cover rounded-[2px] border border-slate-200 shrink-0"
        />
        <span className="uppercase text-[10px] sm:text-[11px] font-bold text-slate-700 tracking-wider">
          {currentLang.code}
        </span>
        {showLabel && (
          <span className="hidden sm:inline text-xs text-slate-600 font-medium ml-0.5 truncate max-w-[80px] lg:max-w-none">
            {currentLang.nativeLabel}
          </span>
        )}
        {isTranslating ? (
          <Loader2 className="w-3.5 h-3.5 text-accent-500 animate-spin shrink-0 ml-0.5" />
        ) : (
          <ChevronDown 
            className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180 text-accent-500" : ""
            }`} 
          />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: direction === "up" ? 4 : -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: direction === "up" ? 4 : -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={`absolute ${
              direction === "up" ? "bottom-full mb-2 left-0 sm:right-0 sm:left-auto" : "top-full mt-1.5 right-0"
            } w-52 rounded-md border border-slate-200 bg-white py-1.5 shadow-lg z-50 divide-y divide-slate-100`}
          >
            <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>Select Language</span>
              <Globe className="w-3 h-3 text-slate-400" />
            </div>

            <div className="max-h-64 overflow-y-auto py-1">
              {AVAILABLE_LANGUAGES.map((lang) => {
                const isActive = selectedLanguage === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      changeLanguage(lang.code);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-2.5 w-full px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                      isActive
                        ? "bg-accent-50/80 text-accent-700 font-semibold"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://flagcdn.com/w40/${lang.flag}.png`}
                      alt=""
                      className="w-4.5 h-3 object-cover rounded-[1px] border border-slate-200 shrink-0 select-none"
                    />
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="truncate leading-tight">{lang.nativeLabel}</span>
                      <span className="text-[10px] text-slate-400 leading-tight">{lang.label}</span>
                    </div>
                    {isActive && (
                      <Check className="w-3.5 h-3.5 text-accent-600 shrink-0 ml-auto" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
