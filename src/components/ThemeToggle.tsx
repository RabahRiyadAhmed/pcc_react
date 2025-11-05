import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { useLayout } from "../helpers/LayoutContext";
import { LayoutColor } from "../constants/layout";

/**
 * Détecte si le système est en mode sombre
 */
const getSystemDarkMode = (): boolean => {
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return true;
  }
  return false;
};

const ThemeToggle: React.FC = () => {
  const { layout, changeLayoutColor } = useLayout();
  const [isDarkMode, setIsDarkMode] = useState(
    layout.layoutColor === LayoutColor.LAYOUT_COLOR_DARK
  );

  // 🔍 Detecter le mode système au premier rendu
  useEffect(() => {
    const systemDark = getSystemDarkMode();
    const savedTheme = localStorage.getItem("theme"); // "dark" ou "light"
    let isDark = isDarkMode;

    if (savedTheme) {
      isDark = savedTheme === "dark";
    } else {
      isDark = systemDark;
    }

    changeLayoutColor(
      isDark ? LayoutColor.LAYOUT_COLOR_DARK : LayoutColor.LAYOUT_COLOR_LIGHT
    );
    setIsDarkMode(isDark);
  }, []);

  // 🔄 Quand l’utilisateur change le thème manuellement
  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    changeLayoutColor(
      newMode ? LayoutColor.LAYOUT_COLOR_DARK : LayoutColor.LAYOUT_COLOR_LIGHT
    );
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  // 🖥️ Ecoute les changements du système (si l’utilisateur modifie son mode global)
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      const systemPrefersDark = e.matches;
      setIsDarkMode(systemPrefersDark);
      changeLayoutColor(
        systemPrefersDark
          ? LayoutColor.LAYOUT_COLOR_DARK
          : LayoutColor.LAYOUT_COLOR_LIGHT
      );
      localStorage.setItem("theme", systemPrefersDark ? "dark" : "light");
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [changeLayoutColor]);

  return (
    <Button
      variant={isDarkMode ? "outline-light" : "outline-dark"}
      size="sm"
      onClick={toggleTheme}
      title={isDarkMode ? "Passer en mode clair" : "Passer en mode sombre"}
    >
      {isDarkMode ? "☀️" : "🌙"}
    </Button>
  );
};

export default ThemeToggle;
