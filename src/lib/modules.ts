import fs from "fs";
import path from "path";
import type { Locale } from "./i18n";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ModuleSection {
  id: string;
  title: string;
  summary: string;
  sourceRefs: string[]; // slugs of sources this section draws from
  quiz?: QuizQuestion[];
}

export interface Module {
  slug: string;
  title: string;
  description: string;
  audiences: string[];
  sections: ModuleSection[];
}

function modulesDir(locale: Locale): string {
  const suffix = locale === "en" ? "" : `-${locale}`;
  return path.join(process.cwd(), "content", `modules${suffix}`);
}

export function loadModule(slug: string, locale: Locale = "en"): Module | null {
  const dir = modulesDir(locale);
  const filePath = path.join(dir, `${slug}.json`);
  if (!fs.existsSync(filePath)) {
    // Fall back to English if locale-specific module doesn't exist
    if (locale !== "en") return loadModule(slug, "en");
    return null;
  }
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as Module;
}

export function listModules(locale: Locale = "en"): { slug: string; title: string; description: string }[] {
  const dir = modulesDir(locale);
  if (!fs.existsSync(dir)) {
    // Fall back to English
    if (locale !== "en") return listModules("en");
    return [];
  }
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf-8");
    const mod = JSON.parse(raw) as Module;
    return { slug: mod.slug, title: mod.title, description: mod.description };
  });
}
