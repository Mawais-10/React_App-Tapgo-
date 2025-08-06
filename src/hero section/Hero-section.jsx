import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../navigation/LanguageContext";
import { fadeUp, fadeRight } from "../motionVariants";

const translations = {
  en: {
    heading1: "Transform Your Restaurant",
    heading2: "TapGo - No Hardware Costs!",
    para: "Boost your restaurant's revenue, cut down on labor costs, and simplify the ordering and payment process with TapGo. Elevate efficiency in any restaurant or fast-food establishment.",
    learnMore: "Learn More",
    getStarted: "Get Started",
  },
  fr: {
    heading1: "Transformez votre restaurant",
    heading2: "TapGo - Aucun coût matériel !",
    para: "Augmentez les revenus de votre restaurant, réduisez les coûts de main-d'œuvre et simplifiez les commandes et les paiements avec TapGo.",
    learnMore: "En savoir plus",
    getStarted: "Commencer",
  },
  de: {
    heading1: "Verwandeln Sie Ihr Restaurant",
    heading2: "TapGo - Keine Hardwarekosten!",
    para: "Steigern Sie den Umsatz, senken Sie die Arbeitskosten und vereinfachen Sie den Bestellvorgang mit TapGo.",
    learnMore: "Mehr erfahren",
    getStarted: "Jetzt starten",
  },
  it: {
    heading1: "Trasforma il tuo ristorante",
    heading2: "TapGo - Nessun costo hardware!",
    para: "Aumenta le entrate del ristorante, riduci i costi del personale e semplifica gli ordini e i pagamenti con TapGo.",
    learnMore: "Scopri di più",
    getStarted: "Inizia ora",
  },
};

const Herosection = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="px-4 sm:px-8 lg:px-24 py-10 my-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
      <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="max-w-[700px] font-bold text-3xl sm:text-4xl lg:text-5xl text-[#3a3a3a] font-poppins">
            {t.heading1}
            <span className="text-[#a5183d]"> {t.heading2}</span>
          </h1>

          <p className="mt-4 max-w-md text-base sm:text-lg text-gray-700 font-inter">
            {t.para}
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row justify-center gap-2 mt-4">
          <button
            style={{
              boxShadow: "0 4px 25px rgba(0,0,0,0.20)",
              border: "none",
              color: "black",
            }}
            className="bg-white py-3 px-6 rounded cursor-pointer"
          >
            {t.learnMore}
          </button>
          <button
            style={{ boxShadow: "0 4px 25px rgba(0,0,0,0.20)" }}
            className="bg-[#a5183d] py-3 px-6 text-white rounded cursor-pointer"
          >
            {t.getStarted}
          </button>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex justify-center">
        <motion.div
          variants={fadeRight}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <img
            src="https://tapgo.ch/wp-content/uploads/2025/04/tapgo-site-ang-e1745854744617.png"
            alt="TapGo Hardware"
            className="w-[250px] sm:w-[350px] lg:w-[500px]"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Herosection;
