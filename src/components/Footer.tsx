import React from "react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/footer.css";

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          © {new Date().getFullYear()} Hóquei Clube Desterro. {t("footer.rights")}.
        </p>
        <p className="footer-credit">
          Made with ❤️ by{" "}
          <a 
            href="https://gabschlemper.dev/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="footer-link"
          >
            gabschlemper
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
