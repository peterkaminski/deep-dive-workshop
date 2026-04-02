"use client";

import { useState, useEffect } from "react";
import SectionNav from "./SectionNav";
import ChatPanel from "./ChatPanel";
import Quiz from "./Quiz";
import { useLanguage } from "./LanguageContext";

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface ModuleSection {
  id: string;
  title: string;
  summary: string;
  sourceRefs: string[];
  quiz?: QuizQuestion[];
}

interface Module {
  slug: string;
  title: string;
  description: string;
  audiences: string[];
  sections: ModuleSection[];
}

export default function ModuleView({ slug }: { slug: string }) {
  const { locale, t } = useLanguage();
  const [mod, setMod] = useState<Module | null>(null);
  const [currentSectionId, setCurrentSectionId] = useState<string>("");
  const [completedSections, setCompletedSections] = useState<Set<string>>(
    new Set()
  );
  const [showChat, setShowChat] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMod(null);
    setError(null);
    fetch(`/api/module/${slug}?locale=${locale}`)
      .then((res) => {
        if (!res.ok) throw new Error("Module not found");
        return res.json();
      })
      .then((data: Module) => {
        setMod(data);
        setCurrentSectionId(data.sections[0]?.id ?? "");
        setCompletedSections(new Set());
      })
      .catch((e) => setError(e.message));
  }, [slug, locale]);

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (!mod) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-zinc-400 animate-pulse">Loading...</p>
      </div>
    );
  }

  const currentSection = mod.sections.find((s) => s.id === currentSectionId);
  const currentIndex = mod.sections.findIndex((s) => s.id === currentSectionId);

  function goToNext() {
    if (!mod) return;
    setCompletedSections((prev) => new Set([...prev, currentSectionId]));
    if (currentIndex < mod.sections.length - 1) {
      setCurrentSectionId(mod.sections[currentIndex + 1].id);
    }
  }

  function goToPrev() {
    if (!mod || currentIndex <= 0) return;
    setCurrentSectionId(mod.sections[currentIndex - 1].id);
  }

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <aside className="w-72 border-r border-zinc-200 p-4 overflow-y-auto flex-shrink-0 hidden md:block">
        <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-3">
          {t("sections")}
        </h2>
        <SectionNav
          sections={mod.sections}
          currentId={currentSectionId}
          onSelect={setCurrentSectionId}
          completedSections={completedSections}
        />
        <div className="mt-6 pt-4 border-t border-zinc-200">
          <p className="text-xs text-zinc-400">
            {completedSections.size} {t("of")} {mod.sections.length} {t("completed")}
          </p>
          <div className="mt-2 h-2 bg-zinc-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 rounded-full transition-all"
              style={{
                width: `${(completedSections.size / mod.sections.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {currentSection && (
          <>
            <div className="flex-1 overflow-y-auto p-8 max-w-3xl">
              <p className="text-sm text-zinc-400 mb-1">
                {t("sectionOf", { current: currentIndex + 1, total: mod.sections.length })}
              </p>
              <h2 className="text-2xl font-bold text-zinc-900 mb-6">
                {currentSection.title}
              </h2>

              {/* Section summary — rendered as paragraphs */}
              <div className="prose prose-zinc max-w-none">
                {currentSection.summary.split("\n\n").map((para, i) => (
                  <p key={i} dangerouslySetInnerHTML={{ __html: formatMarkdown(para) }} />
                ))}
              </div>

              {/* Source references */}
              <div className="mt-6 pt-4 border-t border-zinc-200">
                <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">
                  {t("sourcesForSection")}
                </p>
                <ul className="text-sm text-zinc-500 space-y-1">
                  {currentSection.sourceRefs.map((ref) => (
                    <li key={ref} className="flex items-center gap-1">
                      <span className="text-zinc-300">&#8226;</span>
                      {ref.replace(/^\d+-/, "").replace(/-/g, " ")}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quiz */}
              {currentSection.quiz && currentSection.quiz.length > 0 && (
                <div className="mt-8">
                  <Quiz key={currentSection.id} questions={currentSection.quiz} />
                </div>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-4 border-t border-zinc-200">
                <button
                  onClick={goToPrev}
                  disabled={currentIndex === 0}
                  className="text-sm text-blue-600 hover:text-blue-800 disabled:text-zinc-300 disabled:cursor-not-allowed"
                >
                  &larr; {t("previous")}
                </button>
                {currentIndex < mod.sections.length - 1 ? (
                  <button
                    onClick={goToNext}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    {t("nextSection")} &rarr;
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      setCompletedSections(
                        (prev) => new Set([...prev, currentSectionId])
                      )
                    }
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                  >
                    {t("completeModule")}
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </main>

      {/* Chat panel (toggle) */}
      <div className="flex flex-col border-l border-zinc-200 w-96 hidden lg:flex">
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200">
          <h3 className="text-sm font-semibold text-zinc-700">{t("askQuestions")}</h3>
          <button
            onClick={() => setShowChat(!showChat)}
            className="text-xs text-blue-600 hover:text-blue-800"
          >
            {showChat ? t("hide") : t("show")}
          </button>
        </div>
        {showChat && (
          <ChatPanel
            moduleTitle={mod.title}
            sectionTitle={currentSection?.title ?? ""}
          />
        )}
        {!showChat && (
          <div className="flex-1 flex items-center justify-center p-4">
            <button
              onClick={() => setShowChat(true)}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              {t("openChat")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** Minimal markdown-to-HTML for bold text within paragraphs */
function formatMarkdown(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}
