import {
  defaultLanguage,
  type Language,
  languages,
  type TranslationKey,
  uiElements,
} from "./ui.ts";

const isLanguage = (value: string): value is Language =>
  Object.hasOwn(languages, value);

export function getLangFromUrl(url: URL): Language {
  const lang = url.pathname.split("/")[1];
  return isLanguage(lang) ? lang : defaultLanguage;
}

export function useTranslation(language: Language) {
  const localizedUI = uiElements[language];
  return (key: TranslationKey) => localizedUI[key];
}

export function getLangStaticPaths() {
  return Object.keys(languages).map((lang) => ({ params: { lang } }));
}
