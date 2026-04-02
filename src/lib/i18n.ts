export type Locale = "en" | "fr";

export const translations = {
  en: {
    // App
    appTitle: "Deep Dive Workshop",
    appDescription:
      "Interactive learning modules built on expert-curated knowledge. Every answer grounded in vetted sources — never the open internet.",
    availableModules: "Available Modules",
    noModules: "No modules available yet.",
    startLearning: "Start learning",

    // Module view
    allModules: "All Modules",
    sections: "Sections",
    completed: "completed",
    of: "of",
    sectionOf: "Section {current} of {total}",
    previous: "Previous",
    nextSection: "Next Section",
    completeModule: "Complete Module",

    // Sources
    sourcesForSection: "Sources for this section",

    // Quiz
    checkUnderstanding: "Check Your Understanding",
    checkAnswer: "Check Answer",
    correct: "Correct!",
    notQuite: "Not quite.",

    // Chat
    askQuestions: "Ask Questions",
    hide: "Hide",
    show: "Show",
    openChat: "Open chat to ask questions about this section",
    chatPlaceholder: "Ask about this topic...",
    ask: "Ask",
    thinking: "Thinking...",
    chatHint:
      "Ask a question about this section. Answers come only from the curated source material.",
    sources: "Sources:",
    chatError: "Sorry, something went wrong.",

    // Language
    language: "Language",
  },
  fr: {
    // App
    appTitle: "Atelier d'Approfondissement",
    appDescription:
      "Modules d'apprentissage interactifs basés sur des connaissances expertes et vérifiées. Chaque réponse est fondée sur des sources validées — jamais sur l'internet ouvert.",
    availableModules: "Modules Disponibles",
    noModules: "Aucun module disponible pour le moment.",
    startLearning: "Commencer",

    // Module view
    allModules: "Tous les Modules",
    sections: "Sections",
    completed: "terminée(s)",
    of: "sur",
    sectionOf: "Section {current} sur {total}",
    previous: "Précédent",
    nextSection: "Section Suivante",
    completeModule: "Terminer le Module",

    // Sources
    sourcesForSection: "Sources de cette section",

    // Quiz
    checkUnderstanding: "Testez Vos Connaissances",
    checkAnswer: "Vérifier",
    correct: "Correct !",
    notQuite: "Pas tout à fait.",

    // Chat
    askQuestions: "Poser des Questions",
    hide: "Masquer",
    show: "Afficher",
    openChat: "Ouvrir le chat pour poser des questions sur cette section",
    chatPlaceholder: "Posez une question sur ce sujet...",
    ask: "Envoyer",
    thinking: "Réflexion en cours...",
    chatHint:
      "Posez une question sur cette section. Les réponses proviennent uniquement des sources vérifiées.",
    sources: "Sources :",
    chatError: "Désolé, une erreur s'est produite.",

    // Language
    language: "Langue",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["en"];

export function t(locale: Locale, key: TranslationKey, vars?: Record<string, string | number>): string {
  let text: string = translations[locale][key];
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replace(`{${k}}`, String(v));
    }
  }
  return text;
}
