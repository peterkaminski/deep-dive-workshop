"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageContext";

interface Citation {
  title: string;
  slug: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  citations?: Citation[];
}

export default function ChatPanel({
  moduleTitle,
  sectionTitle,
}: {
  moduleTitle: string;
  sectionTitle: string;
}) {
  const { locale, t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const question = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, moduleTitle, sectionTitle, locale }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.answer, citations: data.citations },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: t("chatError") },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        {messages.length === 0 && (
          <p className="text-sm text-zinc-400 italic">
            {t("chatHint")}
          </p>
        )}
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`rounded-lg px-4 py-3 text-sm ${
              msg.role === "user"
                ? "bg-blue-50 text-blue-900 ml-8"
                : "bg-zinc-50 text-zinc-800 mr-8"
            }`}
          >
            <p className="whitespace-pre-wrap">{msg.content}</p>
            {msg.citations && msg.citations.length > 0 && (
              <div className="mt-2 pt-2 border-t border-zinc-200">
                <p className="text-xs text-zinc-500 font-medium">{t("sources")}</p>
                <ul className="text-xs text-zinc-500">
                  {msg.citations.map((c, j) => (
                    <li key={j}>— {c.title}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="bg-zinc-50 rounded-lg px-4 py-3 text-sm text-zinc-400 mr-8 animate-pulse">
            {t("thinking")}
          </div>
        )}
      </div>
      <form onSubmit={handleSubmit} className="border-t border-zinc-200 p-4 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("chatPlaceholder")}
          className="flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {t("ask")}
        </button>
      </form>
    </div>
  );
}
