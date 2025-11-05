import React, { useState, useEffect } from "react";
import { Dropdown } from "react-bootstrap";
import classNames from "classnames";
import { useTranslation } from "react-i18next";

import enFlag from "./flags/US.svg";
import frFlag from "./flags/FR.svg";
import dzFlag from "./flags/DZ.svg";

interface Language {
  name: string;
  flag: string;
  lang: string;
  dir: "ltr" | "rtl";
}

const Languages: Language[] = [
  {
    name: "English",
    flag: enFlag,
    lang: "en",
    dir: "ltr",
  },
  {
    name: "French", 
    flag: frFlag,
    lang: "fr",
    dir: "ltr",
  },
  {
    name: "Arabic",
    flag: dzFlag,
    lang: "ar",
    dir: "rtl",
  },
];

const LanguageDropdown: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [selectedLang, setSelectedLang] = useState<Language>(Languages[0]);
  const [currentDir, setCurrentDir] = useState<"ltr" | "rtl">("ltr");

useEffect(() => {
  // Cherche d'abord la langue sauvegardée dans localStorage
  let savedLang = localStorage.getItem("language");

  // Sinon détecte la langue du navigateur
  if (!savedLang) {
    const browserLang = navigator.language.split("-")[0]; // "fr-FR" -> "fr"
    const systemLang = Languages.find((l) => l.lang === browserLang);
    savedLang = systemLang ? systemLang.lang : "en"; // fallback
    localStorage.setItem("language", savedLang);
  }

  // Trouve la config correspondante dans ton tableau
  const lang = Languages.find((l) => l.lang === savedLang) || Languages[0];
  setSelectedLang(lang);
  applyLanguageSettings(lang);
}, [i18n]);

  const applyLanguageSettings = (lang: Language) => {
    // Set HTML direction and language
    document.documentElement.dir = lang.dir;
    document.documentElement.lang = lang.lang;
    setCurrentDir(lang.dir);
    
    // Add/remove RTL class to body for additional styling
    if (lang.dir === "rtl") {
      document.body.classList.add("rtl");
      document.body.classList.remove("ltr");
    } else {
      document.body.classList.add("ltr");
      document.body.classList.remove("rtl");
    }
    
    // Change i18n language
    i18n.changeLanguage(lang.lang);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleLanguageChange = (lang: Language) => {
    applyLanguageSettings(lang);
    setSelectedLang(lang);
    localStorage.setItem("language", lang.lang);
    setDropdownOpen(false);
  };

  return (
    <Dropdown show={dropdownOpen} onToggle={toggleDropdown}>
      <Dropdown.Toggle
        id="dropdown-languages"
        as="a"
        onClick={toggleDropdown}
        className={classNames("nav-link waves-effect waves-light", {
          show: dropdownOpen,
        })}
      >
        <img src={selectedLang.flag} alt={selectedLang.name} height="16" />
        {/* Utilisation conditionnelle des classes de marge */}
        <span className={currentDir === 'rtl' ? 'me-2' : 'ms-2'}>
          {t(selectedLang.name)}
        </span>
      </Dropdown.Toggle>
      <Dropdown.Menu className="dropdown-menu dropdown-menu-end">
        {(Languages || []).map((lang, i) => (
          <Dropdown.Item
            key={i}
            className="dropdown-item notify-item"
            onClick={() => handleLanguageChange(lang)}
          >
            <img 
              src={lang.flag} 
              alt={lang.name} 
              className={currentDir === 'rtl' ? 'ms-1' : 'me-1'} 
              height="12" 
            />
            <span className="align-middle">{t(lang.name)}</span>
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default LanguageDropdown;