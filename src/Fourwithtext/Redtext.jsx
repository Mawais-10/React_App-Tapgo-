import React from "react";
import { motion } from "framer-motion";
import { fadeLeft } from "./motionVariants";
import { useLanguage } from "../navigation/LanguageContext";

const translations = {
  en: {
    heading: "What Does TapGo Offer?",
    subheading:
      "Get 8,000 CHF worth of hardware and installation for FREE! Includes 2 kiosks + cash register – Pay 0 CHF",
    paragraph:
      "From online ordering to POS and billing, TapGo serves the key to restaurant success.",
  },
  fr: {
    heading: "Que propose TapGo ?",
    subheading:
      "Obtenez du matériel et l'installation d'une valeur de 8 000 CHF GRATUITEMENT ! Comprend 2 kiosques + une caisse enregistreuse – Payez 0 CHF",
    paragraph:
      "De la commande en ligne au point de vente et à la facturation, TapGo est la clé du succès des restaurants.",
  },
};

const Redtext = () => {
  const { language } = useLanguage();
  const t = translations[language] || translations.en;

  return (
    <section className="bg-gray-50 py-16 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6 sm:space-y-8"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            {t.heading.split("TapGo").map((part, i) => (
              <React.Fragment key={i}>
                {part}
                {i < t.heading.split("TapGo").length - 1 && (
                  <span className="text-pink-600">TapGo</span>
                )}
              </React.Fragment>
            ))}
          </h2>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-pink-600 leading-tight">
            {t.subheading}
          </h3>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl">
            {t.paragraph}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Redtext;
