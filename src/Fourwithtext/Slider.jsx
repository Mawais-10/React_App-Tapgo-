import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../navigation/LanguageContext";

const translations = {
  en: {
    heading: "Our Trusted Partners",
  },
  fr: {
    heading: "Nos partenaires de confiance",
  },
  de: {
    heading: "Unsere vertrauenswürdigen Partner",
  },
  it: {
    heading: "I nostri partner fidati",
  },
};


const Slider = () => {
  const [index, setIndex] = useState(0);
  const [visibleItems, setVisibleItems] = useState(3);
  const { language } = useLanguage();
  const t = translations[language] || translations.en;

  const logos = [
    "pictures/logo 1.png",
    "pictures/logo 2.png",
    "pictures/logo 3.png",
    "pictures/logo 1.png",
    "pictures/logo 2.png",
    "pictures/logo 1.png",
    "pictures/logo 2.png",
    "pictures/logo 3.png",
    "pictures/logo 1.png",
    "pictures/logo 2.png",
  ];

  useEffect(() => {
    const updateVisibleItems = () => {
      if (window.innerWidth < 640) {
        setVisibleItems(1); // Mobile
      } else if (window.innerWidth < 1024) {
        setVisibleItems(2); // Tablet
      } else {
        setVisibleItems(3); // Desktop
      }
    };

    updateVisibleItems();
    window.addEventListener("resize", updateVisibleItems);
    return () => window.removeEventListener("resize", updateVisibleItems);
  }, []);

  const ScrollRight = () => {
    if (index < logos.length - visibleItems) {
      setIndex((prev) => prev + 1);
    }
  };

  const ScrollLeft = () => {
    if (index > 0) {
      setIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 my-8 sm:my-12">
      {/* Heading */}
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-center text-gray-800 mb-6">
        {t.heading}
      </h2>

      <div className="relative overflow-hidden">
        {/* Left Arrow */}
        <button
          onClick={ScrollLeft}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 bg-white p-2 sm:p-3 shadow-lg rounded-full hover:bg-gray-50 transition"
          aria-label="Previous"
        >
          ←
        </button>

        {/* Logos */}
        <div
          className="flex transition-transform duration-500 ease-in-out gap-4 sm:gap-5 py-4"
          style={{
            width: `${(logos.length * 100) / visibleItems}%`,
            transform: `translateX(-${(100 / logos.length) * index}%)`,
          }}
        >
          {logos.map((src, i) => (
            <motion.img
              src={src}
              key={i}
              alt={`Logo ${i + 1}`}
              className="w-[90%] max-w-[350px] h-40 sm:h-48 object-contain flex-shrink-0 rounded-xl"
            />
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={ScrollRight}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 bg-white p-2 sm:p-3 shadow-lg rounded-full hover:bg-gray-50 transition"
          aria-label="Next"
        >
          →
        </button>
      </div>
    </div>
  );
};

export default Slider;
