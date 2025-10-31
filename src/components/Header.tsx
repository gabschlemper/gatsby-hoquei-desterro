import React from "react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import "../styles/header.css";

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="header">
      <div className="header-container">
        <a href="#home" className="logo">
          <img src="/logo.svg" alt="Hóquei Desterro" className="logo-icon" />
          <span className="logo-text">Hóquei Desterro</span>
        </a>
        
        <nav className="nav">
          <a href="#home" className="nav-link">{t("nav.home")}</a>
          <a href="#about" className="nav-link">{t("nav.about")}</a>
          <a href="#titles" className="nav-link">{t("nav.titles")}</a>
          <a href="#blog" className="nav-link">{t("nav.blog")}</a>
          <a href="#contact" className="nav-link">{t("nav.contact")}</a>
        </nav>

        <div className="controls">
          <button
            className="control-btn"
            onClick={() => setLanguage(language === "en-US" ? "pt-BR" : "en-US")}
            aria-label="Toggle language"
          >
            {language === "en-US" ? "PT" : "EN"}
          </button>
          
          <button
            className="control-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
