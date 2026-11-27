import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./en.json";
import fr from "./fr.json";
import ar from "./ar.json";
import de from "./de.json";
import es from "./es.json";

export const RTL_LANGUAGES = ["ar"];

/* Locale used by Intl for dates/numbers (Arabic keeps Latin digits). */
const INTL_LOCALES = { en: "en-GB", fr: "fr-FR", ar: "ar-u-nu-latn", de: "de-DE", es: "es-ES" };

export function intlLocale(lng) {
  return INTL_LOCALES[(lng || "en").split("-")[0]] || "en-GB";
}

/* Keep <html lang/dir>, the tab title and the meta description in sync. */
function syncDocument(lng) {
  if (typeof document === "undefined") return;
  const code = (lng || "en").split("-")[0];
  const root = document.documentElement;
  root.lang = code;
  root.dir = RTL_LANGUAGES.includes(code) ? "rtl" : "ltr";
  document.title = i18n.t("meta.title");
  document.querySelector('meta[name="description"]')?.setAttribute("content", i18n.t("meta.description"));
}

i18n.on("languageChanged", syncDocument);

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      ar: { translation: ar },
      de: { translation: de },
      es: { translation: es },
    },
    supportedLngs: ["en", "fr", "ar", "de", "es"],
    nonExplicitSupportedLngs: true,
    load: "languageOnly",
    fallbackLng: "en",
    /* English by default: only an explicit choice (?lang=xx or a saved pick) changes it. */
    detection: {
      order: ["querystring", "localStorage"],
      lookupQuerystring: "lang",
      lookupLocalStorage: "i18nextLng",
      caches: ["localStorage"],
    },
    interpolation: { escapeValue: false },
  });

syncDocument(i18n.resolvedLanguage);

export default i18n;
