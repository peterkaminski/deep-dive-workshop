"use client";

import { use } from "react";
import ModuleView from "@/components/ModuleView";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/components/LanguageContext";

export default function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      <header className="h-16 border-b border-zinc-200 flex items-center justify-between px-6">
        <a href="/" className="text-sm text-zinc-500 hover:text-zinc-800">
          &larr; {t("allModules")}
        </a>
        <LanguageSwitcher />
      </header>
      <ModuleView slug={slug} />
    </div>
  );
}
