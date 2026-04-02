import Anthropic from "@anthropic-ai/sdk";
import { getChunks, retrieveChunks } from "@/lib/sources";
import type { Locale } from "@/lib/i18n";

const anthropic = new Anthropic();

export async function POST(request: Request) {
  const { question, moduleTitle, sectionTitle, locale = "en" } = await request.json();

  if (!question) {
    return Response.json({ error: "question is required" }, { status: 400 });
  }

  const lang = (locale as Locale) === "fr" ? "fr" : "en";
  const chunks = getChunks(lang);
  const relevant = retrieveChunks(chunks, question, 5);

  const context = relevant
    .map(
      (c, i) =>
        `[Source ${i + 1}: "${c.sourceTitle}"]\n${c.text}`
    )
    .join("\n\n---\n\n");

  const langInstruction =
    lang === "fr"
      ? "Respond entirely in French."
      : "Respond entirely in English.";

  const systemPrompt = `You are an expert tutor helping a learner understand ${moduleTitle ?? "this topic"}${sectionTitle ? `, specifically the section on "${sectionTitle}"` : ""}.

RULES:
- ${langInstruction}
- Answer ONLY using the provided source material below. Do not use outside knowledge.
- If the answer is not in the sources, say so honestly.
- Cite your sources by name when making claims (e.g., "According to [Source Title]...").
- Keep answers clear and concise — aim for 2-4 paragraphs.
- Adjust complexity to the learner's question. Simple questions get simple answers.

SOURCE MATERIAL:
${context}`;

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    system: systemPrompt,
    messages: [{ role: "user", content: question }],
  });

  const textContent = message.content.find((c) => c.type === "text");
  const answer = textContent ? textContent.text : "No response generated.";

  const citations = relevant.map((c) => ({
    title: c.sourceTitle,
    slug: c.sourceSlug,
  }));

  return Response.json({ answer, citations });
}
