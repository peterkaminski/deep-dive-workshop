"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/components/LanguageContext";

interface ModuleSummary {
  slug: string;
  title: string;
  description: string;
}

export default function Home() {
  const { locale, t } = useLanguage();
  const [modules, setModules] = useState<ModuleSummary[]>([]);

  useEffect(() => {
    fetch(`/api/module?locale=${locale}`)
      .then((res) => res.json())
      .then(setModules);
  }, [locale]);

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="bg-white border-b border-zinc-200">
        <div className="max-w-5xl mx-auto px-6 py-8 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900">
              {t("appTitle")}
            </h1>
            <p className="mt-2 text-lg text-zinc-600 max-w-2xl">
              {t("appDescription")}
            </p>
          </div>
          <LanguageSwitcher />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-6">
          {t("availableModules")}
        </h2>

        {modules.length === 0 ? (
          <p className="text-zinc-400">{t("noModules")}</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {modules.map((mod) => (
              <Link
                key={mod.slug}
                href={`/module/${mod.slug}`}
                className="block bg-white rounded-xl border border-zinc-200 p-6 hover:shadow-md hover:border-zinc-300 transition-all"
              >
                <h3 className="text-xl font-semibold text-zinc-900">
                  {mod.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-600">{mod.description}</p>
                <span className="inline-block mt-4 text-sm font-medium text-blue-600">
                  {t("startLearning")} &rarr;
                </span>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
