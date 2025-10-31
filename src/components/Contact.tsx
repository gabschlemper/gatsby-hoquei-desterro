import React from "react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/contact.css";

const Contact: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div className="contact-grid">
          <div className="contact-col">
            <img src="/logo.svg" alt="Hóquei Desterro" className="contact-logo" />
          </div>

          <div className="contact-col">
            <h3 className="contact-heading">{t("contact.title")}</h3>
            <p className="contact-text">{t("contact.description")}</p>
          </div>

          <div className="contact-col">
            <h3 className="contact-heading">{t("contact.sitemap")}</h3>
            <ul className="contact-links">
              <li><a href="#home">{t("nav.home")}</a></li>
              <li><a href="#about">{t("nav.about")}</a></li>
              <li><a href="#titles">{t("nav.titles")}</a></li>
              <li><a href="#contact">{t("nav.contact")}</a></li>
            </ul>
          </div>

          <div className="contact-col">
            <h3 className="contact-heading">{t("contact.info")}</h3>
            <div className="contact-info">
              <a href="https://api.whatsapp.com/send/?phone=554899466555" target="_blank" rel="noopener noreferrer" className="contact-link">
                📱 {t("contact.phone")}
              </a>
              <a href="mailto:hoqueidesterro@gmail.com" target="_blank" rel="noopener noreferrer" className="contact-link">
                ✉️ {t("contact.email")}
              </a>
              <a href="https://www.instagram.com/hcdesterro/" target="_blank" rel="noopener noreferrer" className="contact-link">
                📷 @HCDESTERRO
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
