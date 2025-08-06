import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "./motionVariants";
import { useLanguage } from "../navigation/LanguageContext";

const translations = {
  en: {
    title: "Some of our happy customers",
  },
  fr: {
    title: "Quelques-uns de nos clients satisfaits",
  },
  de: {
    title: "Einige unserer zufriedenen Kunden",
  },
  it: {
    title: "Alcuni dei nostri clienti soddisfatti",
  },
};


const Heading = () => {
  const { language } = useLanguage();
  const t = translations[language] || translations.en;

  return (
    <div className="flex flex-col items-center justify-center px-4 sm:px-6 md:px-0 my-10 sm:my-14 md:my-20">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.7 }}
        className="items-center justify-center flex bg-white rounded-lg p-4 w-full"
      >
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900">
          {t.title}
        </h1>
      </motion.div>
    </div>
  );
};

export default Heading;
