"use client";

interface Section {
  id: string;
  title: string;
}

export default function SectionNav({
  sections,
  currentId,
  onSelect,
  completedSections,
}: {
  sections: Section[];
  currentId: string;
  onSelect: (id: string) => void;
  completedSections: Set<string>;
}) {
  return (
    <nav className="space-y-1">
      {sections.map((s, i) => {
        const isCurrent = s.id === currentId;
        const isCompleted = completedSections.has(s.id);

        return (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${
              isCurrent
                ? "bg-blue-50 text-blue-800 font-medium"
                : "text-zinc-600 hover:bg-zinc-100"
            }`}
          >
            <span
              className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                isCompleted
                  ? "bg-green-100 text-green-700"
                  : isCurrent
                  ? "bg-blue-100 text-blue-700"
                  : "bg-zinc-100 text-zinc-500"
              }`}
            >
              {isCompleted ? "\u2713" : i + 1}
            </span>
            <span className="truncate">{s.title}</span>
          </button>
        );
      })}
    </nav>
  );
}
