import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { titulos } from "../data/titles";
import "../styles/titles.css";

const Titles: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"masculine" | "feminine">("masculine");

  const activeTitles = titulos[activeTab];
  const totalTitles = titulos.masculine.length + titulos.feminine.length;

  const titlesByYear = activeTitles.reduce((acc, titulo) => {
    if (!acc[titulo.ano]) {
      acc[titulo.ano] = [];
    }
    acc[titulo.ano].push(titulo);
    return acc;
  }, {} as Record<string, Array<typeof activeTitles[number]>>);

  const years = Object.keys(titlesByYear).sort((a, b) => parseInt(b) - parseInt(a));

  return (
    <section id="titles" className="titles">
      <div className="titles-container">
        <div className="titles-header">
          <h2 className="titles-main-title">{t("titles.title")}</h2>
          
          <div className="titles-stats-row">
            <div className="titles-stat-card">
              <div className="titles-stat-value">{totalTitles}</div>
              <div className="titles-stat-label">{t("titles.total")}</div>
            </div>
            <div className="titles-stat-card">
              <div className="titles-stat-value">{titulos.masculine.length}</div>
              <div className="titles-stat-label">{t("titles.masculine")}</div>
            </div>
            <div className="titles-stat-card">
              <div className="titles-stat-value">{titulos.feminine.length}</div>
              <div className="titles-stat-label">{t("titles.feminine")}</div>
            </div>
          </div>
        </div>

        <div className="titles-tabs">
          <button
            className={`titles-tab ${activeTab === "masculine" ? "active" : ""}`}
            onClick={() => setActiveTab("masculine")}
          >
            {t("titles.masculine")}
          </button>
          <button
            className={`titles-tab ${activeTab === "feminine" ? "active" : ""}`}
            onClick={() => setActiveTab("feminine")}
          >
            {t("titles.feminine")}
          </button>
        </div>

        <div className="titles-timeline">
          {years.map((year) => (
            <div key={year} className="timeline-year-group">
              <div className="timeline-year-badge">
                <span className="timeline-year">{year}</span>
                <span className="timeline-count">{titlesByYear[year].length}</span>
              </div>
              <div className="timeline-titles">
                {titlesByYear[year].map((titulo) => (
                  <div key={titulo.id} className="timeline-title-card">
                    <div className="title-position">
                      {titulo.nome.match(/(\d+º)/)?.[0] || "🏆"}
                    </div>
                    <div className="title-content">
                      <div className="title-name">{titulo.nome.replace(/^\d+º\s*/, "")}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Titles;
