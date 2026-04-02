"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageContext";

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export default function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const { t } = useLanguage();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  function selectAnswer(qIndex: number, optIndex: number) {
    if (revealed[qIndex]) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }));
  }

  function checkAnswer(qIndex: number) {
    setRevealed((prev) => ({ ...prev, [qIndex]: true }));
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-zinc-800">{t("checkUnderstanding")}</h3>
      {questions.map((q, qi) => {
        const selected = answers[qi];
        const isRevealed = revealed[qi];
        const isCorrect = selected === q.correctIndex;

        return (
          <div key={qi} className="bg-zinc-50 rounded-lg p-4">
            <p className="font-medium text-zinc-800 mb-3">{q.question}</p>
            <div className="space-y-2">
              {q.options.map((opt, oi) => {
                let optClasses =
                  "block w-full text-left rounded-lg border px-3 py-2 text-sm transition-colors ";
                if (isRevealed) {
                  if (oi === q.correctIndex) {
                    optClasses += "border-green-500 bg-green-50 text-green-800";
                  } else if (oi === selected && !isCorrect) {
                    optClasses += "border-red-500 bg-red-50 text-red-800";
                  } else {
                    optClasses += "border-zinc-200 text-zinc-400";
                  }
                } else if (oi === selected) {
                  optClasses += "border-blue-500 bg-blue-50 text-blue-800";
                } else {
                  optClasses +=
                    "border-zinc-200 hover:border-zinc-400 text-zinc-700 cursor-pointer";
                }

                return (
                  <button
                    key={oi}
                    className={optClasses}
                    onClick={() => selectAnswer(qi, oi)}
                    disabled={isRevealed}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {selected !== undefined && !isRevealed && (
              <button
                onClick={() => checkAnswer(qi)}
                className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                {t("checkAnswer")}
              </button>
            )}
            {isRevealed && (
              <div
                className={`mt-3 rounded-lg p-3 text-sm ${
                  isCorrect
                    ? "bg-green-50 text-green-800"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                <p className="font-medium">{isCorrect ? t("correct") : t("notQuite")}</p>
                <p className="mt-1">{q.explanation}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
