import React from "react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/about.css";

const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content-grid">
          <div className="about-text-side">
            <h2 className="about-title">{t("about.title")}</h2>
            <p className="about-description">{t("about.description")}</p>
          </div>
          <div className="about-image-side">
            <img src="/ourhistory.png" alt="Club History" className="about-image" />
          </div>
        </div>

        <div className="about-vision-section">
          <p className="about-vision-text">{t("about.visionText")}</p>
        </div>
      </div>
    </section>
  );
};

export default About;
