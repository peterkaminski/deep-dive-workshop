# Topic Deep-Dive Workshop

> **This is a demonstration app, not a reference work.** It exists to show patterns for building interactive, AI-assisted learning applications with Next.js. The carbon pricing content included here was assembled by Claude Opus 4.6 (an AI language model) as sample material to populate the framework. **Do not treat it as a vetted or authoritative source on carbon pricing.** The intended use is as a starting point you can adapt with content that you curate, review, and take responsibility for.
>
> This project is released under [CC0 1.0 Universal](LICENSE) — dedicated to the public domain. You are free to copy, modify, distribute, and use it for any purpose, commercial or otherwise, without permission or attribution. It is provided as-is, without warranty of any kind. The authors and contributors accept no liability for the accuracy of the content, the fitness of the software for any purpose, or any consequences of its use. See the [LICENSE](LICENSE) file for the full legal text.

---

An interactive learning app built with Next.js + Tailwind CSS + the Claude API. Each module delivers curated, section-by-section content with an AI-powered Q&A panel that answers learner questions strictly from the source material. Bilingual (English/French).

## What This Is

A workshop-style web app that teaches a single topic in depth through structured modules. This instance covers **carbon pricing** across 6 sections:

1. What Is Carbon Pricing?
2. How Carbon Taxes Work
3. How Cap-and-Trade Works
4. Carbon Pricing Around the World
5. What Carbon Pricing Means for Business
6. Equity, Revenue, and Political Challenges

Each section includes:
- A curated summary with citations to source documents
- An **AI-powered Q&A panel** — ask questions and get answers grounded in the 15-document source corpus
- **Quiz questions** to check understanding
- Section navigation sidebar

Plus: full **English/French bilingual support** with a language toggle.

## Quick Start

```bash
git clone <this-repo>
cd deep-dive-workshop
npm install
cp .env.local.example .env.local
# Edit .env.local and add your Anthropic API key
npm run dev
```

Open http://localhost:3000 in your browser. You'll need an [Anthropic API key](https://console.anthropic.com/) for the Q&A chat feature.

## Build for Production

```bash
npm run build
npm start
```

This is a Next.js app with server-side API routes (for the Claude-powered chat), so it requires a Node.js runtime — it is not a static site.

## For Teachers and Professors

This project is designed to be forked and rebuilt with different content. The content layer is cleanly separated from the application code.

### Assignment ideas

**Content-focused (any course):**
- Fork this repo and build a module on a topic from your course
- Translate the existing module into another language
- Review the AI-generated source material against real sources and annotate inaccuracies

**Engineering-focused (CS / web dev):**
- Add a new interactive component (timeline, concept map, comparison table)
- Implement progress tracking with localStorage
- Add a "module builder" admin interface
- Replace keyword-based source retrieval with vector search
- Write unit tests for the API routes

**Combined / capstone:**
- Build a complete module on a topic of your choice, present it to the class, then peer-review another student's module

## Deployment

This app requires a Node.js server (for the Claude API chat routes). Set the `ANTHROPIC_API_KEY` environment variable on your hosting platform.

### Vercel

1. Push your repo to GitHub
2. Go to [Vercel](https://vercel.com/) and click **Add New > Project**
3. Import your repository — Vercel auto-detects Next.js
4. Add `ANTHROPIC_API_KEY` to the environment variables
5. Click **Deploy**

### Cloudflare Pages

1. Push your repo to GitHub or GitLab
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/) and create a new project
3. Connect your repository
4. Set the build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `.next`
   - **Node.js version:** 18 (or later)
5. Add `ANTHROPIC_API_KEY` to the environment variables
6. Click **Save and Deploy**

Note: Cloudflare Pages supports Next.js via its Workers runtime. Check [Cloudflare's Next.js documentation](https://developers.cloudflare.com/pages/framework-guides/nextjs/) for the latest compatibility details.

### Netlify

1. Push your repo to GitHub, GitLab, or Bitbucket
2. Go to [Netlify](https://app.netlify.com/) and click **Add new site > Import an existing project**
3. Connect your repository
4. Set the build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
5. Add `ANTHROPIC_API_KEY` to the environment variables
6. Click **Deploy site**

Netlify supports Next.js server-side features via its [Next.js Runtime](https://docs.netlify.com/frameworks/next-js/overview/).

### Self-hosted / other Node.js hosts

```bash
npm run build
npm start
```

Set `ANTHROPIC_API_KEY` in your environment. The app listens on port 3000 by default. Use a process manager like PM2 or run behind a reverse proxy (nginx, Caddy) for production.

## Project Structure

```
content/
  modules/              # English module definitions (JSON)
    carbon-pricing.json
  modules-fr/           # French module definitions (JSON)
    carbon-pricing.json
  sources/              # English source documents (Markdown)
    01-what-is-carbon-pricing.md
    ...15 files
  sources-fr/           # French source documents (Markdown)
    01-quest-ce-que-la-tarification-du-carbone.md
    ...15 files
src/
  app/
    page.tsx            # Homepage — lists available modules
    module/[slug]/
      page.tsx          # Module viewer with section navigation
    api/
      chat/route.ts     # Claude-powered Q&A endpoint (RAG)
      module/route.ts   # Module listing endpoint
      module/[slug]/
        route.ts        # Single module endpoint
  components/
    ModuleView.tsx      # Main module display
    ChatPanel.tsx       # AI Q&A panel
    Quiz.tsx            # Quiz questions
    SectionNav.tsx      # Section navigation sidebar
    LanguageSwitcher.tsx
    LanguageContext.tsx
  lib/
    modules.ts          # Module loading
    sources.ts          # Source document retrieval (keyword-based RAG)
    i18n.ts             # Internationalization strings
```

## How Content Works

**Modules** are JSON files in `content/modules/` that define the learning structure: sections, summaries, source references, and quiz questions.

**Sources** are Markdown files in `content/sources/` with YAML front matter. They form the knowledge base that the AI Q&A draws from. The chat API retrieves relevant chunks using keyword matching and sends them to Claude as context.

To add a new module, create a JSON definition and its supporting source documents. The app discovers modules automatically from the filesystem.

## Tech Stack

- **Next.js 16** with the App Router and TypeScript
- **React 19**
- **Tailwind CSS v4**
- **Anthropic Claude API** (SDK v0.82) for AI-powered Q&A
- **gray-matter** for Markdown front matter parsing
- Keyword-based retrieval for source chunking (suitable for ~50 sources; swap for vector search at scale)

## License

This project is released under [CC0 1.0 Universal](LICENSE) — dedicated to the public domain. You can copy, modify, distribute, and use it for any purpose without asking permission.

The content within this module references real-world policies, programs, and research. All source material was AI-generated and should be independently verified before use in any context where accuracy matters.
