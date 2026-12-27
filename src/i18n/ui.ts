export const languages = {
  en: "English",
  es: "Español",
} as const;

export type Language = keyof typeof languages;

export const defaultLanguage: Language = "en";

export const uiElements = {
  en: {
    "nav.projects": "Projects",
  },
  es: {
    "nav.projects": "Proyectos",
  },
} as const;

export type TranslationKey = keyof typeof uiElements.en;
