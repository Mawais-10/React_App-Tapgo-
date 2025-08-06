import { motion } from "framer-motion";
import { fadeLeft } from "./motionVariants";
import { useLanguage } from "../navigation/LanguageContext";

const translations = {
  en: [
    {
      title: "Fast Delivery",
      text: "POS display enhances customer experience, boosts sales, and streamlines operations.",
    },
    {
      title: "Fresh Food",
      text: "An online store enhances user experience, drives more sales, and streamlines digital operation",
    },
    {
      title: "Affordable Price",
      text: "TapGo Simplifies ordering with our convenient QR code ordering system.",
    },
    {
      title: "Great Taste",
      text: "TapGo Kiosk systems provide self-service options, reducing wait times and increasing efficiency.",
    },
    {
      title: "Healthy Options",
      text: "Transform your restaurant operations with our comprehensive management software portal.",
    },
    {
      title: "24/7 Service",
      text: "Always ready for you",
    },
  ],
  fr: [
    {
      title: "Livraison rapide",
      text: "L'affichage POS améliore l'expérience client, augmente les ventes et simplifie les opérations.",
    },
    {
      title: "Nourriture fraîche",
      text: "Une boutique en ligne améliore l'expérience utilisateur, stimule les ventes et simplifie les opérations numériques.",
    },
    {
      title: "Prix abordable",
      text: "TapGo simplifie la commande avec notre système pratique de commande par QR code.",
    },
    {
      title: "Goût exceptionnel",
      text: "Les kiosques TapGo offrent un libre-service, réduisant les temps d'attente et augmentant l'efficacité.",
    },
    {
      title: "Options saines",
      text: "Transformez vos opérations de restaurant avec notre portail logiciel de gestion complet.",
    },
    {
      title: "Service 24h/24 et 7j/7",
      text: "Toujours prêt pour vous",
    },
  ],
  de: [
    {
      title: "Schnelle Lieferung",
      text: "POS-Displays verbessern das Kundenerlebnis, steigern den Umsatz und optimieren die Abläufe.",
    },
    {
      title: "Frisches Essen",
      text: "Ein Online-Shop verbessert die Benutzererfahrung, steigert den Umsatz und rationalisiert digitale Abläufe.",
    },
    {
      title: "Erschwinglicher Preis",
      text: "TapGo vereinfacht die Bestellung mit unserem praktischen QR-Code-Bestellsystem.",
    },
    {
      title: "Ausgezeichneter Geschmack",
      text: "TapGo-Kiosksysteme bieten Selbstbedienung, reduzieren Wartezeiten und steigern die Effizienz.",
    },
    {
      title: "Gesunde Optionen",
      text: "Verwandeln Sie Ihre Restaurantabläufe mit unserem umfassenden Verwaltungsportal.",
    },
    {
      title: "24/7 Service",
      text: "Immer für Sie da",
    },
  ],
  it: [
    {
      title: "Consegna veloce",
      text: "Il display POS migliora l'esperienza del cliente, aumenta le vendite e semplifica le operazioni.",
    },
    {
      title: "Cibo fresco",
      text: "Un negozio online migliora l’esperienza utente, aumenta le vendite e ottimizza le operazioni digitali.",
    },
    {
      title: "Prezzo accessibile",
      text: "TapGo semplifica l’ordinazione con il nostro comodo sistema QR code.",
    },
    {
      title: "Ottimo gusto",
      text: "I chioschi TapGo offrono opzioni self-service, riducendo i tempi di attesa e aumentando l’efficienza.",
    },
    {
      title: "Opzioni salutari",
      text: "Trasforma le operazioni del tuo ristorante con il nostro portale software di gestione completo.",
    },
    {
      title: "Servizio 24/7",
      text: "Sempre pronto per te",
    },
  ],
};


const backgrounds = [
  "bg-pink-500 opacity-90",
  "bg-yellow-500 opacity-90",
  "bg-pink-500 opacity-90",
  "bg-pink-500 opacity-90",
  "bg-yellow-500 opacity-90",
  "bg-pink-500 opacity-90",
];

const imageSources = [
  "pictures/4.png",
  "pictures/6.png",
  "pictures/4.png",
  "pictures/6.png",
  "pictures/4.png",
  "pictures/6.png",
];

const GridGallery = () => {
  const { language } = useLanguage();
  const localizedItems = translations[language] || translations.en;

  return (
    <motion.div
      variants={fadeLeft}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.7 }}
      className="bg-white p-4 rounded"
    >
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {localizedItems.map((item, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden shadow-lg"
            >
              <img
                src={`${imageSources[index]}?w=400&q=80`}
                alt={item.title}
                className="w-full h-60 sm:h-72 lg:h-80 object-cover transition-opacity duration-300"
                loading="lazy"
              />
              <div
                className={`absolute bottom-0 left-0 right-0 px-4 py-6 text-white ${backgrounds[index]} rounded-t-3xl`}
              >
                <h3 className="text-lg sm:text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default GridGallery;
