import { motion } from "framer-motion";
import { fadeUp, fadeLeft, fadeRight } from "../motionVariants";
import { useLanguage } from "../navigation/LanguageContext";

const translations = {
  en: {
    heading: "Enhance Your Business with TapGo Custom POS System",
    paragraph1:
      "Step into the future with TapGo, a point-of-sale system designed to meet the unique challenges of your industry. Our platform, developed with input from seasoned business owners, ensures precision and efficiency in every transaction.",
    paragraph2:
      "We know that a kiosk stands or falls on a well developed menu structure, delicious photos, logical additions and targeted up selling. Together, we set up a solid base and teach you how to update your menu yourself daily, introduce new dishes and adjust prices.",
    highlight: "Easily customize and extend menus - ",
    button: "Learn More",
  },

  fr: {
    heading: "Améliorez votre entreprise avec le système POS personnalisé TapGo",
    paragraph1:
      "Entrez dans le futur avec TapGo, un système de point de vente conçu pour relever les défis uniques de votre secteur. Notre plateforme, développée avec l’aide de restaurateurs expérimentés, garantit précision et efficacité à chaque transaction.",
    paragraph2:
      "Nous savons qu’un kiosque dépend d’un menu bien structuré, de photos appétissantes, d’ajouts logiques et d’une vente incitative ciblée. Ensemble, nous mettons en place une base solide et vous apprenons à mettre à jour votre menu quotidiennement, à introduire de nouveaux plats et à ajuster les prix.",
    highlight: "Personnalisez et développez facilement vos menus - ",
    button: "En savoir plus",
  },

  de: {
    heading: "Verbessern Sie Ihr Geschäft mit dem individuellen TapGo-POS-System",
    paragraph1:
      "Betreten Sie die Zukunft mit TapGo – einem Point-of-Sale-System, das speziell auf die Herausforderungen Ihrer Branche zugeschnitten ist. Unsere Plattform, entwickelt mit erfahrenen Unternehmern, sorgt für Präzision und Effizienz bei jeder Transaktion.",
    paragraph2:
      "Wir wissen, dass ein Kiosk von einer gut entwickelten Menüstruktur, ansprechenden Fotos, logischen Ergänzungen und gezieltem Upselling abhängt. Gemeinsam schaffen wir eine solide Grundlage und zeigen Ihnen, wie Sie Ihr Menü täglich selbst aktualisieren, neue Gerichte einführen und Preise anpassen können.",
    highlight: "Passen Sie Menüs einfach an und erweitern Sie sie – ",
    button: "Mehr erfahren",
  },

  it: {
    heading: "Migliora la tua attività con il sistema POS personalizzato TapGo",
    paragraph1:
      "Entra nel futuro con TapGo, un sistema di punto vendita progettato per affrontare le sfide specifiche del tuo settore. La nostra piattaforma, sviluppata con il contributo di imprenditori esperti, garantisce precisione ed efficienza in ogni transazione.",
    paragraph2:
      "Sappiamo che un chiosco dipende da una struttura del menu ben sviluppata, foto accattivanti, aggiunte logiche e vendite mirate. Insieme creiamo una base solida e ti insegniamo come aggiornare il tuo menu quotidianamente, introdurre nuovi piatti e modificare i prezzi.",
    highlight: "Personalizza ed estendi facilmente i menu - ",
    button: "Scopri di più",
  },
};


const Foodapp = () => {
  const { language } = useLanguage();
  const t = translations[language] || translations["en"];

  return (
    <div className="overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Image */}
          <div className="flex justify-center lg:justify-start">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-md"
            >
              <img
                src="pictures/7.png"
                alt="TapGo POS System"
                className="w-full h-auto object-contain rounded-lg shadow-lg"
              />
            </motion.div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <motion.div
              variants={fadeRight}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.7 }}
              className="space-y-4"
            >
              <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-gray-900">
                {t.heading}
              </h1>
            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-4"
            >
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                {t.paragraph1}
              </p>

              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                <span className="font-semibold text-gray-900">{t.highlight}</span>
                {t.paragraph2}
              </p>

              <button className="mt-6 bg-[#a5183d] py-3 px-8 text-white rounded-lg shadow-md hover:bg-[#8a1432] transition-colors duration-200 text-base sm:text-lg font-medium">
                {t.button}
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Foodapp;
