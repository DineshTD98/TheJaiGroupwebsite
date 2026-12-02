import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { translations, getLocaleFromPathname } from "../data/translations.js";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const getInitialLocale = () => {
    if (typeof window !== "undefined") {
      const pathLocale = getLocaleFromPathname(window.location.pathname);
      if (pathLocale && pathLocale !== "en") {
        return pathLocale;
      }
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get("lang");
      if (qLang === "pt" || qLang === "es" || qLang === "en") {
        return qLang;
      }
      const saved = localStorage.getItem("thejaigroup_locale");
      if (saved === "pt" || saved === "es" || saved === "en") {
        return saved;
      }
    }
    return "en";
  };

  const [locale, setLocaleState] = useState(getInitialLocale);
  const [toastMessage, setToastMessage] = useState("");

  const setLocale = useCallback((newLocale, showToast = true) => {
    if (newLocale !== "en" && newLocale !== "pt" && newLocale !== "es") return;
    setLocaleState(newLocale);

    if (typeof window !== "undefined") {
      localStorage.setItem("thejaigroup_locale", newLocale);
      document.documentElement.lang = newLocale === "pt" ? "pt-BR" : newLocale;

      // Dispatch custom event so non-React/vanilla JS listeners (like Globe / Canvas) can update
      window.dispatchEvent(
        new CustomEvent("thejaigroup_language_change", {
          detail: { locale: newLocale },
        })
      );
    }

    if (showToast) {
      const messages = {
        pt: "Idioma alterado para Português (Brasil)",
        es: "Idioma cambiado a Español",
        en: "Language switched to English",
      };
      setToastMessage(messages[newLocale]);
      setTimeout(() => setToastMessage(""), 3500);
    }
  }, []);

  const translateToBrazil = useCallback(() => setLocale("pt"), [setLocale]);
  const translateToSpain = useCallback(() => setLocale("es"), [setLocale]);
  const translateToEnglish = useCallback(() => setLocale("en"), [setLocale]);

  useEffect(() => {
    const handlePopState = () => {
      const loc = getLocaleFromPathname(window.location.pathname);
      if (loc && loc !== locale) {
        setLocale(loc, false);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [locale, setLocale]);

  const t = useCallback(
    (section, key, fallback = "") => {
      try {
        const sec = translations[section];
        if (sec && sec[locale] && sec[locale][key] !== undefined) {
          return sec[locale][key];
        }
        if (sec && sec["en"] && sec["en"][key] !== undefined) {
          return sec["en"][key];
        }
      } catch (err) {
        console.error("Translation lookup error:", err);
      }
      return fallback || key;
    },
    [locale]
  );

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        translateToBrazil,
        translateToSpain,
        translateToEnglish,
        t,
        translations,
        toastMessage,
      }}
    >
      {children}

      {/* Floating Language Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            zIndex: 99999,
            backgroundColor: "#1c1d22",
            color: "#ffffff",
            padding: "12px 20px",
            borderRadius: "999px",
            fontSize: "13.5px",
            fontWeight: 600,
            boxShadow: "0 12px 30px rgba(0, 0, 0, 0.35)",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            border: "1px solid rgba(250, 100, 38, 0.6)",
            pointerEvents: "none",
          }}
        >
          <span style={{ fontSize: "18px" }}>
            {locale === "pt" ? "🇧🇷" : locale === "es" ? "🇪🇸" : "🇬🇧"}
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

