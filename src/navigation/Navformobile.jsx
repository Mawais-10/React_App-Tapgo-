import React, { useState } from "react";
import { useLanguage } from "./LanguageContext";
const MobileNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownOpen2, setDropdownOpen2] = useState(false);
  const { changeLanguage } = useLanguage();

  return (
    <div className="block md:hidden  bg-white shadow-md w-screen  top-0 left-0 right-0 ">
      <div className="flex justify-between items-center px-4 py-2">
        <div className="flex-shrink-0">
          <img
            src="https://tapgo.ch/wp-content/uploads/2025/03/Logo_TapGo-1-removebg-preview-e1746880941801.png"
            alt="Logo"
            className="w-20 h-auto"
          />
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl mr-4  "
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      <div
        className={`${
          menuOpen ? "max-w-full" : "max-h-0"
        } overflow-hidden transition-all duration-300 ease-in-out`}
      >
        <div className="px-4 pb-4 space-y-1">
          <a
            href="#"
            className="block py-2 w-screen pl-4 -ml-4  text-gray-800 hover:bg-gray-800 hover:text-white rounded transition-all duration-200"
          >
            Home
          </a>
          <a
            href="#"
            className="block py-2 w-screen pl-4 -ml-4  text-gray-800 hover:bg-gray-800 hover:text-white rounded transition-all duration-200"
          >
            Pricing
          </a>

          <a
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className=" block w-screen  pr-4 py-2 text-gray-800 hover:bg-gray-800 hover:text-white rounded transition-all duration-200"
          >
            Services {dropdownOpen ? "▲" : "▼"}
          </a>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              dropdownOpen ? "max-w-full mt-1" : "max-h-0"
            }`}
          >
            <div className="ml-4 space-y-2 pt-2">
              <a
                href="#"
                className="block text-gray-700 w-full pl-4 -ml-4 hover:bg-gray-800 hover:text-white px-2 py-1 rounded transition"
              >
                Kiosk
              </a>
            </div>
          </div>

          <a
            onClick={() => { setDropdownOpen2(!dropdownOpen2); changeLanguage("en"); }}
            className=" block w-screen  pr-4 py-2 text-gray-800 hover:bg-gray-800 hover:text-white rounded transition-all duration-200"
        
             >
            English {dropdownOpen2 ? "▲" : "▼"}
          </a>

         

          <div
            className={`overflow-hidden transition-all duration-300 ${
              dropdownOpen2 ? "max-w-full mt-1" : "max-h-0"
            }`}
          >
            <div className="ml-4 space-y-2 pt-2">
              <a
                href="#"
                className="block text-gray-700 w-full pl-4 -ml-4 hover:bg-gray-800 hover:text-white px-2 py-1 rounded transition"
                onClick={() => changeLanguage("fr")}
              >
                French
              </a>
              <a
                href="#"
                className="block text-gray-700 w-full pl-4 -ml-4 hover:bg-gray-800 hover:text-white px-2 py-1 rounded transition"
                onClick={() => changeLanguage("de")}
              >
                German
              </a>
              <a
                href="#"
                className="block text-gray-700 w-full pl-4 -ml-4 hover:bg-gray-800 hover:text-white px-2 py-1 rounded transition"
                onClick={() => changeLanguage("it")}
              >
                Italian
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileNavbar;
