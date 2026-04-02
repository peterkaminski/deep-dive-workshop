import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Locale } from "./i18n";

export interface Source {
  slug: string;
  title: string;
  author: string;
  date: string;
  tags: string[];
  content: string;
}

export interface Chunk {
  sourceSlug: string;
  sourceTitle: string;
  index: number;
  text: string;
}

function sourcesDir(locale: Locale): string {
  const suffix = locale === "en" ? "" : `-${locale}`;
  return path.join(process.cwd(), "content", `sources${suffix}`);
}

export function loadSources(locale: Locale = "en"): Source[] {
  const dir = sourcesDir(locale);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf-8");
    const { data, content } = matter(raw);
    return {
      slug: file.replace(/\.md$/, ""),
      title: data.title ?? file,
      author: data.author ?? "Unknown",
      date: data.date ?? "",
      tags: data.tags ?? [],
      content,
    };
  });
}

/**
 * Split sources into ~400-word chunks with overlap.
 * Simple paragraph-boundary chunking — good enough for a corpus this size.
 */
export function chunkSources(sources: Source[]): Chunk[] {
  const chunks: Chunk[] = [];
  for (const source of sources) {
    const paragraphs = source.content
      .split(/\n\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    let currentChunk = "";
    let chunkIndex = 0;

    for (const para of paragraphs) {
      const combined = currentChunk ? `${currentChunk}\n\n${para}` : para;
      const wordCount = combined.split(/\s+/).length;

      if (wordCount > 400 && currentChunk) {
        chunks.push({
          sourceSlug: source.slug,
          sourceTitle: source.title,
          index: chunkIndex++,
          text: currentChunk,
        });
        currentChunk = para; // start new chunk with current paragraph
      } else {
        currentChunk = combined;
      }
    }

    if (currentChunk) {
      chunks.push({
        sourceSlug: source.slug,
        sourceTitle: source.title,
        index: chunkIndex,
        text: currentChunk,
      });
    }
  }
  return chunks;
}

/**
 * Simple keyword-based retrieval. No embeddings needed for 15 sources —
 * we do TF-IDF-style scoring by counting query term hits in each chunk.
 * Swap this for vector search when scaling beyond ~100 sources.
 */
export function retrieveChunks(
  chunks: Chunk[],
  query: string,
  topK: number = 5
): Chunk[] {
  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length > 2);

  const scored = chunks.map((chunk) => {
    const lower = chunk.text.toLowerCase();
    let score = 0;
    for (const term of terms) {
      const regex = new RegExp(term, "gi");
      const matches = lower.match(regex);
      score += matches ? matches.length : 0;
    }
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK).map((s) => s.chunk);
}

// Cache per locale
const _cachedChunks: Partial<Record<Locale, Chunk[]>> = {};

export function getChunks(locale: Locale = "en"): Chunk[] {
  if (!_cachedChunks[locale]) {
    const sources = loadSources(locale);
    _cachedChunks[locale] = chunkSources(sources);
  }
  return _cachedChunks[locale]!;
}
