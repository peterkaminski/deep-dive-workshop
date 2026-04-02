# How This Project Was Built

This project was built in a single session using [Claude Code](https://claude.com/product/claude-code) with Claude Opus 4.6. The entire app — content, components, API routes, and styling — was generated through conversational prompts. No code was written by hand.

## Background

The project originated from an interview between Mark Trexler (creator of the Climate Web, a massive climate knowledge base) and Peter Kaminski. The interview explored the challenge of making deep, expert-curated content accessible — the core problem being that users won't dig through a large toolbox on their own.

Claude read the interview transcript and brainstormed five app concepts. The human selected **Topic Deep-Dive Workshop** — interactive learning modules with AI-powered Q&A grounded in curated sources. The concept was then refined into a project plan and built in the same session.

## The Prompts

### 1. Concept brainstorm

Claude read the interview transcript and generated 5 app concepts: a guided explorer, a topic deep-dive workshop, an expert brief generator, a living index, and a debate simulator. The human picked #2.

### 2. Project plan

Claude wrote a project plan: 5 phases, Next.js + Tailwind + Claude API stack, with a target use case of deep-topic learning for business professionals and educators.

### 3. Content synthesis

Rather than waiting for the business owner to provide content, the human asked Claude to pick a topic and synthesize source material. Claude chose **carbon pricing** and wrote 15 substantive Markdown source documents covering fundamentals, mechanics, global landscape, business impacts, equity, politics, voluntary markets, education, and future outlook.

### 4. Build the app

Claude built the entire application:
- Next.js App Router project with TypeScript and Tailwind CSS
- Content library with Markdown parsing and keyword-based chunk retrieval
- RAG chat API endpoint using the Claude SDK
- Module data layer loading JSON definitions from the filesystem
- Complete UI: section navigation, formatted summaries, source references, interactive quizzes, chat panel, homepage with module listing
- One complete pilot module (Understanding Carbon Pricing) with 6 sections

The app compiled and ran on the first attempt.

### 5. Bug fix

First user test revealed that quiz state persisted across sections. Fixed by adding a React `key` prop to force remounting the Quiz component per section.

### 6. Internationalization

The human asked for English/French bilingual support. Claude built:
- A language context provider and translation infrastructure
- English/French toggle in the header
- All 15 source documents rewritten in French
- French module JSON with all sections, summaries, and quiz questions
- Chat API updated to respond in the selected language using the corresponding source corpus

The French content was written using parallel background agents for speed.

### 7. Open-source packaging

License, README, and this document were added following the pattern established by the companion project [static-knowledge-app](../static-knowledge-app/).

## What was one-shot vs. iterated

**One-shot (no revisions needed):**
- The entire Next.js application — all components, API routes, and styling
- All 15 English source documents
- The module JSON schema and content
- The RAG chat pipeline
- The i18n infrastructure

**Iterated:**
- Quiz state persistence bug (one fix)
- Open-source packaging (documentation, license, README)

## Tools and stack

- **Claude Code** (CLI) with **Claude Opus 4.6** — all code generation and file manipulation
- **Next.js 16** with the App Router and TypeScript
- **React 19**
- **Tailwind CSS v4**
- **Anthropic Claude API** (SDK v0.82) for the Q&A chat endpoint
- **gray-matter** for Markdown front matter parsing

## Reproducing this

You could reproduce a similar app on a different topic with a prompt along these lines:

> Build a Next.js learning app on [your topic]. Include 5-7 structured sections with curated summaries, quiz questions, and an AI-powered Q&A panel that answers questions strictly from a set of source documents. Write 10-15 Markdown source documents on the topic. Use TypeScript, Tailwind CSS, and the Anthropic Claude API. All content should be loaded from the filesystem — no database needed at this scale.

The content quality will depend on the model's knowledge of the topic. For any topic where accuracy matters, treat AI-generated content as a first draft that requires expert review — not as a finished product.
