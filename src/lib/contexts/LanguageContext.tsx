"use client";

import React, { createContext, useContext, useState, type ReactNode } from "react";

export type LanguageCode = "en" | "hi" | "ar" | "es" | "fr" | "pt" | "de" | "id" | "bn" | "ru";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  flag: string;
}

export const AVAILABLE_LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", nativeLabel: "English", flag: "gb" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", flag: "in" },
  { code: "ar", label: "Arabic", nativeLabel: "العربية", flag: "sa" },
  { code: "es", label: "Spanish", nativeLabel: "Español", flag: "es" },
  { code: "fr", label: "French", nativeLabel: "Français", flag: "fr" },
  { code: "pt", label: "Portuguese", nativeLabel: "Português", flag: "pt" },
  { code: "de", label: "German", nativeLabel: "Deutsch", flag: "de" },
  { code: "id", label: "Indonesian", nativeLabel: "Bahasa", flag: "id" },
  { code: "bn", label: "Bengali", nativeLabel: "বাংলা", flag: "bd" },
  { code: "ru", label: "Russian", nativeLabel: "Русский", flag: "ru" },
];

export interface LanguageContextType {
  selectedLanguage: LanguageCode;
  changeLanguage: (code: LanguageCode) => void;
  t: (key: string) => string;
  isTranslating: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  selectedLanguage: "en",
  changeLanguage: () => {},
  t: (k) => k,
  isTranslating: false,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>("en");

  return (
    <LanguageContext.Provider
      value={{
        selectedLanguage,
        changeLanguage: (code) => setSelectedLanguage(code),
        t: (key) => key,
        isTranslating: false,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  return useContext(LanguageContext);
}
