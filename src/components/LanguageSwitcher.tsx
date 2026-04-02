"use client";

import { useLanguage } from "./LanguageContext";
import type { Locale } from "@/lib/i18n";

const labels: Record<Locale, string> = {
  en: "English",
  fr: "Français",
};

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-lg border border-zinc-200 overflow-hidden text-sm">
      {(Object.keys(labels) as Locale[]).map((loc) => (
        <button
          key={loc}
          onClick={() => setLocale(loc)}
          className={`px-3 py-1.5 transition-colors ${
            locale === loc
              ? "bg-blue-600 text-white"
              : "bg-white text-zinc-600 hover:bg-zinc-50"
          }`}
        >
          {labels[loc]}
        </button>
      ))}
    </div>
  );
}
