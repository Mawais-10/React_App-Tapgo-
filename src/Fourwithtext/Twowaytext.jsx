import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "./motionVariants";
import { useLanguage } from "../navigation/LanguageContext";

const translations = {
  en: {
    stat1: {
      label: "Average ticket size",
      value: "+35%",
    },
    stat2: {
      label: "Reduced waiting time",
      value: "-30%",
    },
    testimonial: {
      company: "FRYDATE",
      quote:
        "“TAPGO approach is personal and customer-oriented. During the entire process their communication was prompt and transparent. They delivered a superb end result and the after-sales service is top notch!”",
    },
  },
  fr: {
    stat1: {
      label: "Taille moyenne du ticket",
      value: "+35%",
    },
    stat2: {
      label: "Temps d'attente réduit",
      value: "-30%",
    },
    testimonial: {
      company: "FRYDATE",
      quote:
        "« L'approche de TAPGO est personnelle et orientée client. Pendant tout le processus, leur communication a été rapide et transparente. Ils ont livré un excellent résultat final et leur service après-vente est irréprochable ! »",
    },
  },
  de: {
    stat1: {
      label: "Durchschnittlicher Bestellwert",
      value: "+35%",
    },
    stat2: {
      label: "Verkürzte Wartezeit",
      value: "-30%",
    },
    testimonial: {
      company: "FRYDATE",
      quote:
        "„Der Ansatz von TAPGO ist persönlich und kundenorientiert. Während des gesamten Prozesses war die Kommunikation schnell und transparent. Sie lieferten ein hervorragendes Endergebnis und ihr After-Sales-Service ist erstklassig!“",
    },
  },
  it: {
    stat1: {
      label: "Dimensione media dello scontrino",
      value: "+35%",
    },
    stat2: {
      label: "Tempo di attesa ridotto",
      value: "-30%",
    },
    testimonial: {
      company: "FRYDATE",
      quote:
        "“L'approccio di TAPGO è personale e orientato al cliente. Durante tutto il processo, la comunicazione è stata tempestiva e trasparente. Hanno consegnato un risultato finale eccellente e il servizio post-vendita è di altissimo livello!”",
    },
  },
};


const Twowaytext = () => {
  const { language } = useLanguage();
  const t = translations[language] || translations.en;

  return (
    <div className="bg-[#fffdfa] py-12 px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row items-center justify-center gap-6 max-w-7xl mx-auto">
      <motion.div
        variants={fadeLeft}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <div className="bg-[#bb1542] text-white px-8 py-5 rounded-2xl text-center w-full sm:w-[180px]">
            <p className="text-2xl font-bold">{t.stat1.value}</p>
            <p className="text-sm mt-1">{t.stat1.label}</p>
          </div>
          <div className="bg-[#bb1542] text-white px-8 py-5 rounded-2xl text-center w-full sm:w-[180px]">
            <p className="text-2xl font-bold">{t.stat2.value}</p>
            <p className="text-sm mt-1">{t.stat2.label}</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        variants={fadeRight}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="bg-white w-[90%] max-w-sm mx-auto shadow-2xl px-5 py-5 rounded-xl w-full max-w-md text-center md:text-left">
          <h4 className="font-bold bg-black text-white inline-block px-2 py-1 mb-2">
            {t.testimonial.company}
          </h4>
          <p className="text-sm text-gray-800">{t.testimonial.quote}</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Twowaytext;
