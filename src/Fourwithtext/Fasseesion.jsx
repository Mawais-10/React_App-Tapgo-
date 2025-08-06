import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../navigation/LanguageContext"; 
import { fadeUp, fadeLeft } from "./motionVariants";

const translations = {
  en: {
    heading: "FAQ",
    subheading: "Answers to frequently asked questions",
    data: [
      {
        question: "💡 What exactly is TapGo?",
        answer:
          "TapGo is an all-in-one solution for digitizing restaurants. We provide self-ordering kiosks, QR code ordering, mobile payment, and ultra-simple software—all with no setup fees or monthly subscriptions. You only pay a small fee per order, capped at CHF 349/month.",
      },
      {
        question: "🛠️ Are there any hardware or installation fees?",
        answer: "No hardware or installation fees are charged. Everything is included.",
      },
      {
        question: "💳 How are you paid?",
        answer: "We only charge a small fee per order, capped at CHF 349/month.",
      },
      {
        question: "📅 Can I cancel at any time?",
        answer: "Yes, you can cancel any time without any cancellation fee.",
      },
      {
        question: "🎯 What if my restaurant doesn’t take many orders?",
        answer: "No problem — you will never be charged more than CHF 349/month.",
      },
      {
        question: "⚡ How quickly can I be up and running?",
        answer: "You can get started within a few days of signing up.",
      },
      {
        question: "📞 Do you have customer service or support?",
        answer: "Yes, our support team is available to assist you anytime.",
      },
      {
        question: "🍽️ Who can use TapGo?",
        answer: "Any food business—restaurants, cafés, food trucks—can use TapGo.",
      },
      {
        question: "📆 What happens after 3 years of use?",
        answer: "You continue as normal. No long-term obligations or lock-ins.",
      },
    ],
  },

  fr: {
    heading: "FAQ",
    subheading: "Réponses aux questions fréquemment posées",
    data: [
      {
        question: "💡 Qu'est-ce que TapGo exactement ?",
        answer:
          "TapGo est une solution tout-en-un pour digitaliser les restaurants. Nous fournissons des bornes de commande, le paiement mobile, et un logiciel simple sans frais d'installation ni abonnement mensuel. Vous payez uniquement une petite commission par commande, plafonnée à CHF 349/mois.",
      },
      {
        question: "🛠️ Y a-t-il des frais de matériel ou d'installation ?",
        answer: "Aucun frais de matériel ou d'installation. Tout est inclus.",
      },
      {
        question: "💳 Comment êtes-vous rémunérés ?",
        answer: "Nous prenons une petite commission par commande, plafonnée à CHF 349/mois.",
      },
      {
        question: "📅 Puis-je annuler à tout moment ?",
        answer: "Oui, vous pouvez annuler à tout moment sans frais.",
      },
      {
        question: "🎯 Et si mon restaurant ne reçoit pas beaucoup de commandes ?",
        answer: "Aucun problème — vous ne paierez jamais plus de CHF 349/mois.",
      },
      {
        question: "⚡ En combien de temps puis-je commencer ?",
        answer: "Vous pouvez commencer quelques jours après votre inscription.",
      },
      {
        question: "📞 Avez-vous un service client ?",
        answer: "Oui, notre équipe est disponible pour vous aider à tout moment.",
      },
      {
        question: "🍽️ Qui peut utiliser TapGo ?",
        answer: "Tout établissement de restauration peut utiliser TapGo.",
      },
      {
        question: "📆 Que se passe-t-il après 3 ans d'utilisation ?",
        answer: "Vous continuez normalement. Pas d'engagement à long terme.",
      },
    ],
  },

  de: {
    heading: "FAQ",
    subheading: "Antworten auf häufig gestellte Fragen",
    data: [
      {
        question: "💡 Was genau ist TapGo?",
        answer:
          "TapGo ist eine All-in-One-Lösung zur Digitalisierung von Restaurants. Wir bieten Self-Ordering-Kioske, QR-Bestellung, mobile Zahlung und extrem einfache Software – ganz ohne Einrichtungsgebühren oder monatliche Abos. Sie zahlen nur eine geringe Gebühr pro Bestellung, gedeckelt bei CHF 349/Monat.",
      },
      {
        question: "🛠️ Gibt es Hardware- oder Installationskosten?",
        answer: "Es fallen keine Hardware- oder Installationskosten an. Alles ist inklusive.",
      },
      {
        question: "💳 Wie werdet ihr bezahlt?",
        answer: "Wir erheben nur eine geringe Gebühr pro Bestellung, gedeckelt bei CHF 349/Monat.",
      },
      {
        question: "📅 Kann ich jederzeit kündigen?",
        answer: "Ja, Sie können jederzeit ohne Kündigungsgebühr kündigen.",
      },
      {
        question: "🎯 Was, wenn mein Restaurant nur wenige Bestellungen hat?",
        answer: "Kein Problem – Sie zahlen nie mehr als CHF 349/Monat.",
      },
      {
        question: "⚡ Wie schnell kann ich starten?",
        answer: "Sie können wenige Tage nach der Anmeldung starten.",
      },
      {
        question: "📞 Gibt es Kundenservice oder Support?",
        answer: "Ja, unser Support-Team steht Ihnen jederzeit zur Verfügung.",
      },
      {
        question: "🍽️ Wer kann TapGo nutzen?",
        answer: "Jedes Gastrounternehmen – Restaurants, Cafés, Food Trucks – kann TapGo nutzen.",
      },
      {
        question: "📆 Was passiert nach 3 Jahren Nutzung?",
        answer: "Sie machen einfach weiter wie bisher. Keine langfristigen Verpflichtungen.",
      },
    ],
  },

  it: {
    heading: "FAQ",
    subheading: "Risposte alle domande frequenti",
    data: [
      {
        question: "💡 Cos'è esattamente TapGo?",
        answer:
          "TapGo è una soluzione completa per digitalizzare i ristoranti. Offriamo chioschi self-service, ordinazione tramite QR code, pagamenti mobili e software estremamente semplice—senza costi di installazione o abbonamenti mensili. Paghi solo una piccola commissione per ordine, con un tetto massimo di CHF 349/mese.",
      },
      {
        question: "🛠️ Ci sono costi per hardware o installazione?",
        answer: "No, non ci sono costi per l'hardware o l'installazione. Tutto è incluso.",
      },
      {
        question: "💳 Come venite pagati?",
        answer: "Addebitiamo solo una piccola commissione per ordine, con un limite massimo di CHF 349/mese.",
      },
      {
        question: "📅 Posso cancellare in qualsiasi momento?",
        answer: "Sì, puoi cancellare in qualsiasi momento senza alcuna penale.",
      },
      {
        question: "🎯 E se il mio ristorante riceve pochi ordini?",
        answer: "Nessun problema — non pagherai mai più di CHF 349/mese.",
      },
      {
        question: "⚡ Quanto velocemente posso iniziare?",
        answer: "Puoi iniziare entro pochi giorni dalla registrazione.",
      },
      {
        question: "📞 Avete un servizio clienti o supporto?",
        answer: "Sì, il nostro team di supporto è sempre disponibile ad aiutarti.",
      },
      {
        question: "🍽️ Chi può usare TapGo?",
        answer: "Qualsiasi attività nel settore food—ristoranti, caffè, food truck—può usare TapGo.",
      },
      {
        question: "📆 Cosa succede dopo 3 anni di utilizzo?",
        answer: "Continui normalmente. Nessun vincolo a lungo termine.",
      },
    ],
  },
};


export default function FaqSection() {
  const { language } = useLanguage();
  const t = translations[language] || translations["en"]; 

  const [openIndex, setOpenIndex] = useState(null);
  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-[300] py-11 px-4 -mb-12 ">
      <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-8">
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7 }}
        >
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">{t.heading}</h2>
            <p className="text-gray-600 text-base">{t.subheading}</p>
          </div>
        </motion.div>

        <div className="lg:col-span-2 flex flex-col">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
          >
            {t.data.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className={`transition-all border rounded-md overflow-hidden ${
                    isOpen ? "text-black" : "bg-white text-gray-900"
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex justify-between border-none border-b border-black bg-white items-center px-5 py-2 text-left text-base hover:bg-black hover:text-white focus:outline-none focus:ring-2 focus:ring-gray-200"
                  >
                    {item.question}
                    <span className="text-xl">{isOpen ? "−" : "+"}</span>
                  </button>

                  <div
                    className={`px-5 transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                    } overflow-hidden`}
                  >
                    <p className="text-sm leading-relaxed">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
