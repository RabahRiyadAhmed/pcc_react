import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Fonction pour charger tous les fichiers de ./locales
function loadLocales() {
  const context = require.context("./locales", true, /\.json$/);
  const resources: Record<string, any> = {};

  context.keys().forEach((key: string) => {
    const match = key.match(/\.\/([^/]+)\/([^/]+)\.json$/);
    if (!match) return;

    const [, lang, ns] = match;
    const file = context(key);

    if (!resources[lang]) resources[lang] = {};
    resources[lang][ns] = file;
  });

  return resources;
}

const resources = loadLocales();

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    defaultNS: "translation",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
