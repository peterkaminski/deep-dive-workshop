import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Deep Dive Workshop",
  description:
    "Interactive learning modules built on expert-curated knowledge.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <LanguageProvider>
          <div className="flex-1">{children}</div>
          <footer className="border-t border-zinc-200 bg-zinc-50 py-6 px-6 text-center text-xs text-zinc-400">
            <p className="font-medium text-zinc-500">
              Topic Deep-Dive Workshop · v1.0.0
            </p>
            <p className="mt-1">
              Built with Next.js + Tailwind CSS + Claude API. AI-powered Q&amp;A grounded in curated source documents.
            </p>
            <p className="mt-1">
              Public domain (
              <a
                href="https://creativecommons.org/publicdomain/zero/1.0/"
                className="underline hover:text-zinc-600"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC0
              </a>
              ) · Source code on{" "}
              <a
                href="https://github.com/peterkaminski/deep-dive-workshop"
                className="underline hover:text-zinc-600"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </p>
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
