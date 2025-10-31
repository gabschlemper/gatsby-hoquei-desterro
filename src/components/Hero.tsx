import React from "react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/hero.css";

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">{t("hero.title")}</h1>
          <div className="hero-cta-group">
            <a 
              href="https://api.whatsapp.com/send/?phone=554899466555" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hero-cta"
            >
              {t("hero.cta")}
            </a>
          </div>
        </div>
        
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-value">50+</div>
            <div className="hero-stat-label">{t("hero.stat1")}</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">21</div>
            <div className="hero-stat-label">{t("hero.stat2")}</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">53</div>
            <div className="hero-stat-label">{t("hero.stat3")}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
