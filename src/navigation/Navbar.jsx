import React, { useState } from "react";
import { useLanguage } from "./LanguageContext";
const Navbar = () => {
  const { changeLanguage ,language} = useLanguage();
  const languageNames = {
    en: "English",
    fr: "French",
    de: "German",
    it: "Italian",  
  };

  return (
    <nav
      style={{ boxShadow: "0 4px 25px rgba(0,0,0,0.25)" }}
      className="hidden sm:flex fixed top-0 right-0 left-0 bg-white z-50 shadow-lg py-3 px-4 sm:px-8 md:px-16 lg:px-20 rounded-xl flex-wrap items-center justify-between w-full max-w-[1200px] mx-auto mt-4"
    >
      <div className="w-1/2 sm:w-auto flex items-center space-x-2">
        <img
          className="w-8 sm:w-10 h-auto "
          src="https://tapgo.ch/wp-content/uploads/2025/03/Logo_TapGo-1-removebg-preview-e1746880941801.png"
          alt="Logo"
        />
      </div>

      <div className="hidden md:flex space-x-6 items-center font-medium text-gray-700">
        <a href="#" className="text-[#a5183d] border-b-2 border-[#3a3a3a]">
          Home
        </a>
        <a className="text-gray-700 decoration-transparent" href="#">
          Pricing
        </a>

        <div className="relative group inline-block cursor-pointer">
          <a className="py-2 hover:text-red-500 flex items-center mr-6">
            Service ▼
          </a>

          <div className="absolute left-1 transform -translate-x-1/2 mt-1 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
            <ul className="text-sm text-black list-none px-8 py-2 text-center space-y-2">
              <li>
                <a
                  href="#"
                  className="flex items-center justify-center gap-2 text-black no-underline hover:text-red-500 border-b-2 border-transparent hover:border-red-500 transition-all duration-300"
                >
                  Kiosk
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative group inline-block cursor-pointer">
          <a
            className=" py-2 hover:text-red-500 flex items-center mr-8"
            onClick={() => changeLanguage(languageNames[language])}
          >
           <img
          src={`https://flagcdn.com/${language === "en" ? "us" : language}.svg`}
          alt={language}
          className="w-5 h-5 mr-1"
        />
        {languageNames[language]} ▼
          </a>

          <div className="absolute left-1 transform -translate-x-1/2 mt-1 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
            <ul className="text-sm text-black list-none px-6 py-2 text-center space-y-2">
              <li>
                <a
                  href="#"
                  onClick={() => changeLanguage("fr")}
                  className="flex items-center justify-center gap-2 text-black no-underline hover:text-red-500 border-b-2 border-transparent hover:border-red-500 transition-all duration-300"
                >
                  <img
                    src="https://flagcdn.com/fr.svg"
                    alt="FR"
                    className="w-4 h-4"
                  />
                  French
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={() => changeLanguage("en")}
                  className="flex items-center justify-center gap-2 text-black no-underline hover:text-red-500 border-b-2 border-transparent hover:border-red-500 transition-all duration-300"
                >
                  <img src="https://flagcdn.com/us.svg" alt="EN" class="w-4 h-4" />

                  English
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={() => changeLanguage("de")}
                  className="flex items-center justify-center gap-2 text-black no-underline hover:text-red-500 border-b-2 border-transparent hover:border-red-500 transition-all duration-300"
                >
                  <img
                    src="https://flagcdn.com/de.svg"
                    alt="DE"
                    className="w-4 h-4"
                  />
                  German
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={() => changeLanguage("it")}
                  className="flex items-center justify-center gap-2 text-black no-underline hover:text-red-500 border-b-2 border-transparent hover:border-red-500 transition-all duration-300"
                >
                  <img
                    src="https://flagcdn.com/it.svg"
                    alt="IT"
                    className="w-4 h-4"
                  />
                  Italian
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="w-1/2 sm:w-auto text-right mt-4 md:mt-0">
        <button
          style={{ boxShadow: "0 4px 25px rgba(0,0,0,0.20)" }}
          className="hidden sm:inline-block bg-[#BE1B4D] text-white font-bold px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl shadow-md hover:bg-[#a5183f] transition"
        >
          Talk to us →
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
