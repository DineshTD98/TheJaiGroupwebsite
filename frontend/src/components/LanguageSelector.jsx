import React from "react";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function LanguageSelector({ className = "flags" }) {
  const { locale, setLocale } = useLanguage();

  const languages = [
    {
      code: "en",
      name: "English",
      country: "Global (English)",
      flagSvg: (
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <rect width="60" height="60" fill="#012169" />
          <path d="M0 0L60 60M60 0L0 60" stroke="#fff" strokeWidth="12" />
          <path d="M0 0L60 60M60 0L0 60" stroke="#C8102E" strokeWidth="5" />
          <path d="M30 0V60M0 30H60" stroke="#fff" strokeWidth="18" />
          <path d="M30 0V60M0 30H60" stroke="#C8102E" strokeWidth="10" />
        </svg>
      ),
    },
    {
      code: "pt",
      name: "Português",
      country: "Brazil (Português)",
      flagSvg: (
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <rect width="60" height="60" fill="#009C3B" />
          <path d="M30 10L54 30L30 50L6 30Z" fill="#FFDF00" />
          <circle cx="30" cy="30" r="10" fill="#002776" />
        </svg>
      ),
    },
    {
      code: "es",
      name: "Español",
      country: "Spain (Español)",
      flagSvg: (
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <rect width="60" height="60" fill="#AA151B" />
          <rect y="15" width="60" height="30" fill="#F1BF00" />
        </svg>
      ),
    },
  ];

  return (
    <div
      className={className}
      role="group"
      aria-label="Language and Country Selection"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
    >
      {languages.map((lang) => {
        const isActive = locale === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => setLocale(lang.code)}
            title={lang.country}
            aria-label={`Translate to ${lang.name} - ${lang.country}`}
            aria-pressed={isActive}
            style={{
              padding: 0,
              background: "none",
              border: "none",
              cursor: "pointer",
              borderRadius: "50%",
              width: "30px",
              height: "30px",
              overflow: "hidden",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              transition: "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease",
              boxShadow: isActive
                ? "0 0 0 2.5px #FA6426, 0 3px 8px rgba(250, 100, 38, 0.4)"
                : "0 0 0 1px rgba(0, 0, 0, 0.12)",
              transform: isActive ? "scale(1.1)" : "scale(1)",
              opacity: isActive ? 1 : 0.78,
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.transform = "scale(1.06)";
                e.currentTarget.style.opacity = "1";
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.opacity = "0.78";
              }
            }}
          >
            {lang.flagSvg}
          </button>
        );
      })}
    </div>
  );
}

