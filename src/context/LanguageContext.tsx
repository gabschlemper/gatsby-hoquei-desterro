import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en-US" | "pt-BR";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  "en-US": {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.titles": "Titles",
    "nav.blog": "News",
    "nav.contact": "Contact",
    "hero.title": "Join the Desterro family and make history in field hockey!",
    "hero.cta": "Come play with us!",
    "hero.stat1": "Athletes & Staff",
    "hero.stat2": "Years of History",
    "hero.stat3": "Championships",
    "about.title": "Club History",
    "about.description": "Founded in 2004, Hóquei Clube Desterro, located in Florianópolis, stands out in the sports scene. With teams in male and female categories, adult and youth, the club holds weekly training sessions focused on development and high performance. Member of FHESC and CBHG, it has more than 50 athletes and staff. Actively participating in National, State and Municipal championships, HCD is respected in the sport, competing annually for the podium. Its commitment to technical excellence and sports ethics solidifies its position as a reference in field hockey in the region.",
    "about.vision": "Our Vision",
    "about.visionText": "Athletes aren't born champions - they are selected, trained, molded and tested. Since 2004, Hóquei Clube Desterro has been acting as a competitive force in the Santa Catarina region. We refine pure talent to maturity with quality training, essential exercises and a true love for the sport. Teamwork, perseverance, sportsmanship - these are the characteristics of Hóquei Clube Desterro.",
    "titles.title": "Our Titles",
    "titles.masculine": "Masculine",
    "titles.feminine": "Feminine",
    "titles.total": "Total Championships",
    "contact.title": "About Us",
    "contact.description": "Welcome to Hóquei Clube Desterro, the heart of field hockey in Florianópolis, SC. Our community unites in passion for the sport, promoting camaraderie and excellence. Join us as we celebrate the excitement of hockey and build lasting memories. Live the spirit of the game with us!",
    "contact.sitemap": "Sitemap",
    "contact.info": "Contact",
    "contact.phone": "+55 48 9946-6555",
    "contact.email": "hoqueidesterro@gmail.com",
    "footer.rights": "All rights reserved",
  },
  "pt-BR": {
    "nav.home": "Início",
    "nav.about": "História",
    "nav.titles": "Títulos",
    "nav.blog": "Notícias",
    "nav.contact": "Contato",
    "hero.title": "Junte-se a família Desterro e faça história no hóquei sobre a grama!",
    "hero.cta": "Vem jogar com a gente!",
    "hero.stat1": "Atletas e Colaboradores",
    "hero.stat2": "Anos de História",
    "hero.stat3": "Campeonatos",
    "about.title": "História do Clube",
    "about.description": "Fundado em 2004, o Hóquei Clube Desterro, localizado em Florianópolis, destaca-se no cenário esportivo. Com equipes nas categorias feminina e masculina, adulta e de base, o clube realiza treinos semanais focados no desenvolvimento e alta performance. Integrante da FHESC e membro da CBHG, conta com mais de 50 atletas e colaboradores. Participando ativamente de campeonatos Nacionais, Estaduais e Municipais, o HCD é respeitado no esporte, competindo anualmente pelo pódio. Seu compromisso com a excelência técnica e ética esportiva solidifica sua posição como referência no hóquei sobre a grama na região.",
    "about.vision": "Nossa Visão",
    "about.visionText": "Atletas não nascem campeões - eles são selecionados, treinados, moldados e testados. Desde 2004, o Hóquei Clube Desterro atua como uma força competitiva na região de Santa Catarina. Aprimoramos o talento puro até a maturidade com treinamentos de qualidade, exercícios primordiais e um verdadeiro amor pelo esporte. Trabalho em equipe, perseverança, esportividade - essas são as características do Hóquei Clube Desterro.",
    "titles.title": "Nossos Títulos",
    "titles.masculine": "Masculino",
    "titles.feminine": "Feminino",
    "titles.total": "Total de Campeonatos",
    "contact.title": "Sobre Nós",
    "contact.description": "Seja bem-vindo ao Hóquei Clube Desterro, o coração do hóquei sobre a grama em Florianópolis, SC. Nossa comunidade une-se em paixão pelo esporte, promovendo camaradagem e excelência. Junte-se a nós enquanto celebramos a emoção do hóquei e construímos memórias duradouras. Viva o espírito do jogo conosco!",
    "contact.sitemap": "Mapa do Site",
    "contact.info": "Contato",
    "contact.phone": "+55 48 9946-6555",
    "contact.email": "hoqueidesterro@gmail.com",
    "footer.rights": "Todos os direitos reservados",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>("en-US");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language;
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations["en-US"]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
