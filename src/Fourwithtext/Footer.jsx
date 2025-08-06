import { useLanguage } from "../navigation/LanguageContext";

const translations = {
  en: {
    featuresTitle: "Features",
    features: [
      "Self-ordering Kiosks",
      "QR Code Menus",
      "Contactless Payment",
      "Real-time Analytics",
      "Sand",
    ],
    solutionsTitle: "Solutions",
    solutions: ["Fast Food Chains", "Hotels", "Cafés", "Bars", "Sand"],
  },

  fr: {
    featuresTitle: "Fonctionnalités",
    features: [
      "Bornes libre-service",
      "Menus QR Code",
      "Paiement sans contact",
      "Analytique en temps réel",
      "Sable",
    ],
    solutionsTitle: "Solutions",
    solutions: ["Chaînes de restauration rapide", "Hôtels", "Cafés", "Bars", "Sable"],
  },

  de: {
    featuresTitle: "Funktionen",
    features: [
      "Self-Ordering-Kioske",
      "QR-Code-Menüs",
      "Kontaktloses Bezahlen",
      "Echtzeit-Analysen",
      "Sand",
    ],
    solutionsTitle: "Lösungen",
    solutions: ["Fast-Food-Ketten", "Hotels", "Cafés", "Bars", "Sand"],
  },

  it: {
    featuresTitle: "Funzionalità",
    features: [
      "Chioschi self-service",
      "Menu con QR Code",
      "Pagamento contactless",
      "Analisi in tempo reale",
      "Sabbia",
    ],
    solutionsTitle: "Soluzioni",
    solutions: ["Catene Fast Food", "Hotel", "Caffè", "Bar", "Sabbia"],
  },
};


const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language] || translations["en"];

  return (
    <footer className="text-white py-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1 - Logo and Description */}
        <div className="py-4">
          <h2 className="text-2xl font-bold mb-4">TapGo</h2>
          <img
            className="w-20 h-auto"
            src="https://tapgo.ch/wp-content/uploads/2025/03/Logo_TapGo-1-removebg-preview-e1746880941801.png"
            alt="TapGo Logo"
          />
        </div>

        {/* Column 2 - Features and Solutions */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
          <div>
            <h3 className="text-lg font-semibold mb-3">{t.featuresTitle}</h3>
            <ul className="space-y-2 text-sm text-gray-700 list-none">
              {t.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="space-x-9">
            <h3 className="text-lg font-semibold mb-3">{t.solutionsTitle}</h3>
            <ul className="space-y-2 text-sm text-gray-700 list-none">
              {t.solutions.map((solution, index) => (
                <li key={index}>{solution}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
