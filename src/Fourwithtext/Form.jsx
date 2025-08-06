import { motion } from "framer-motion";
import { fadeLeft } from "./motionVariants";
import { useLanguage } from "../navigation/LanguageContext";

const translations = {
  en: {
    heading: "Get in Touch!",
    subheading: "Together we’ll look for a tailor-made solution!",
    name: "Name",
    email: "Email",
    phone: "Phone",
    message: "Message",
    submit: "Submit",
  },
  fr: {
    heading: "Contactez-nous!",
    subheading: "Ensemble, nous trouverons une solution sur mesure!",
    name: "Nom",
    email: "E-mail",
    phone: "Téléphone",
    message: "Message",
    submit: "Soumettre",
  },
  de: {
    heading: "Kontaktieren Sie uns!",
    subheading: "Gemeinsam finden wir eine maßgeschneiderte Lösung!",
    name: "Name",
    email: "E-Mail",
    phone: "Telefon",
    message: "Nachricht",
    submit: "Absenden",
  },
  it: {
    heading: "Contattaci!",
    subheading: "Insieme cercheremo una soluzione su misura!",
    name: "Nome",
    email: "Email",
    phone: "Telefono",
    message: "Messaggio",
    submit: "Invia",
  },
};


const Form = () => {
  const { language } = useLanguage();
  const t = translations[language] || translations["en"];

  return (
    <motion.div
      variants={fadeLeft}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.8 }}
      className="bg-white p-4 rounded"
    >
      <section className="max-w-3xl mx-auto shadow-2xl mt-10  sm:mt-10 px-6 sm:px-6 md:px-10 pb-10 pt-10  rounded-2xl">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">
            {t.heading}
          </h2>
          <p className="text-sm sm:text-base text-gray-900 mb-6 text-center -mt-5">
            {t.subheading}
          </p>
          <form className="space-y-7 w-full">
            <div>
              <label className="block text-sm text-gray-700">{t.name}</label>
              <input
                type="text"
                className="block w-full border border-gray-200 shadow-sm py-2 focus:outline-none focus:ring-black focus:border-black rounded"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700">{t.email}</label>
              <input
                type="email"
                className="block w-full border border-gray-200 shadow-sm py-2 focus:outline-none focus:ring-black focus:border-black rounded"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700">{t.phone}</label>
              <input
                type="tel"
                className="block w-full border border-gray-200 shadow-sm py-2 focus:outline-none focus:ring-black focus:border-black rounded"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700">{t.message}</label>
              <textarea
                rows="4"
                className="block w-full border border-gray-200 shadow-sm py-2 focus:outline-none focus:ring-black focus:border-black rounded"
              ></textarea>
            </div>

            <div className="text-center pt-4">
              <button
                type="submit"
                style={{ boxShadow: "0 4px 25px rgba(0,0,0,0.20)" }}
                className="bg-[#a5183d] text-sm sm:text-base py-2.5 px-8 sm:w-full sm:px-10 cursor-pointer text-white rounded hover:bg-[#8c1433] transition"
              >
                {t.submit}
              </button>
            </div>
          </form>
        </div>
      </section>
    </motion.div>
  );
};

export default Form;
