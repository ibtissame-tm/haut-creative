import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import fr from "./locales/fr.json";
import ar from "./locales/ar.json";
import en from "./locales/en.json";

i18n
  // 1. Détecte la langue du navigateur / du localStorage
  .use(LanguageDetector)
  // 2. Connecte i18next à React
  .use(initReactI18next)
  .init({
    resources: {
      fr: { translation: fr },
      ar: { translation: ar },
      en: { translation: en },
    },

    fallbackLng: "fr", // langue par défaut si rien n'est détecté

    detection: {
      // Ordre de détection : d'abord le choix sauvegardé, puis le navigateur
      order: ["localStorage", "navigator"],
      // Sauvegarde le choix de l'utilisateur ici
      caches: ["localStorage"],
      lookupLocalStorage: "i18nextLng",
    },

    interpolation: {
      escapeValue: false, // React échappe déjà le HTML
    },
  });

export default i18n;