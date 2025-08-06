import React from "react";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "./motionVariants";
import { useLanguage } from "../navigation/LanguageContext";

const translations = {
  en: {
    title: "A Tailored Kiosk Solution for Your Business",
    subtitle: "TapGo provides a tailored solution to suit the unique needs of any business.",
    features: [
      {
        title: "Seamless Ordering Experience",
        text: "With over three years of refinement, our intuitive ordering system ensures a seamless, distraction-free experience with clear, step-by-step guidance for every customer.",
      },
      {
        title: "Hassle-Free Payment Options",
        text: "Our integrated payment terminal allows customers to pay effortlessly using card, smartphone (Apple Pay/Google Pay), or Payconiq. Eliminate cash handling and minimize staff interaction.",
      },
      {
        title: "Fully Customizable",
        text: "We customize your kiosk to match your brand perfectly. From exterior design to UI, we handle every detail.",
      },
    ],
  },
  fr: {
    title: "Une Solution de Kiosque Sur Mesure pour Votre Entreprise",
    subtitle: "TapGo fournit une solution adaptée aux besoins uniques de chaque entreprise.",
    features: [
      {
        title: "Expérience de Commande Simplifiée",
        text: "Avec plus de trois ans d’amélioration, notre système de commande intuitif garantit une expérience fluide et sans distraction, avec des instructions claires et étape par étape.",
      },
      {
        title: "Options de Paiement sans Tracas",
        text: "Notre terminal de paiement intégré permet aux clients de payer facilement par carte, smartphone (Apple Pay/Google Pay) ou Payconiq. Supprimez la gestion des espèces et réduisez l'interaction avec le personnel.",
      },
      {
        title: "Entièrement Personnalisable",
        text: "Nous personnalisons votre kiosque pour qu'il corresponde parfaitement à votre marque. Du design extérieur à l'interface utilisateur, nous gérons chaque détail.",
      },
    ],
  },
  de: {
    title: "Eine maßgeschneiderte Kiosklösung für Ihr Unternehmen",
    subtitle: "TapGo bietet eine individuell angepasste Lösung für die einzigartigen Anforderungen jedes Unternehmens.",
    features: [
      {
        title: "Nahtloses Bestellerlebnis",
        text: "Mit über drei Jahren Verfeinerung sorgt unser intuitives Bestellsystem für ein reibungsloses, ablenkungsfreies Erlebnis mit klarer Schritt-für-Schritt-Anleitung für jeden Kunden.",
      },
      {
        title: "Problemloses Bezahlen",
        text: "Unser integriertes Zahlungsterminal ermöglicht eine mühelose Zahlung per Karte, Smartphone (Apple Pay/Google Pay) oder Payconiq. Kein Bargeld mehr, weniger Personalinteraktion.",
      },
      {
        title: "Vollständig anpassbar",
        text: "Wir passen Ihren Kiosk individuell an Ihre Marke an – vom Außendesign bis zur Benutzeroberfläche kümmern wir uns um jedes Detail.",
      },
    ],
  },
  it: {
    title: "Una Soluzione Kiosk Su Misura per la Tua Attività",
    subtitle: "TapGo offre una soluzione personalizzata per soddisfare le esigenze uniche di ogni attività.",
    features: [
      {
        title: "Esperienza di Ordine Senza Interruzioni",
        text: "Con oltre tre anni di perfezionamento, il nostro sistema intuitivo garantisce un'esperienza fluida, senza distrazioni, con istruzioni chiare passo dopo passo.",
      },
      {
        title: "Opzioni di Pagamento Senza Problemi",
        text: "Il nostro terminale di pagamento integrato consente ai clienti di pagare facilmente con carta, smartphone (Apple Pay/Google Pay) o Payconiq. Elimina i contanti e riduci l’interazione con il personale.",
      },
      {
        title: "Completamente Personalizzabile",
        text: "Personalizziamo il tuo chiosco per adattarlo perfettamente al tuo brand. Dal design esterno all’interfaccia, curiamo ogni dettaglio.",
      },
    ],
  },
};


const Herosection = () => {
  const { language } = useLanguage();
  const t = translations[language] || translations.en;

  return (
    <section
      style={{ boxShadow: "0 4px 25px rgba(0,0,0,0.15)" }}
      className="rounded-md my-10 px-4 sm:px-8 md:px-16 lg:px-24 py-10"
    >
      <motion.div
        variants={fadeLeft}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.7 }}
      >
        <div className="space-y-6 mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-800">
            {t.subtitle}
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
          >
            {t.features.map((item, index) => (
              <div key={index}>
                <h3 className="text-lg md:text-xl font-semibold text-pink-700">
                  {item.title}
                </h3>
                <p className="text-gray-700 text-sm sm:text-base">
                  {item.text}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="px-4 lg:px-0">
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                variants={fadeRight}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.7 }}
              >
                <img
                  src="https://tapgo.ch/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-25-at-11.39.48-1.jpeg"
                  alt={`TapGo Kiosk ${i + 1}`}
                  className="w-full h-40 sm:h-48 object-cover rounded-lg"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Herosection;
