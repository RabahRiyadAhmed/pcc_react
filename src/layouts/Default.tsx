import React, { useEffect, Suspense } from "react";
import { useLayout } from "../helpers/LayoutContext";
import { changeHTMLAttribute } from "../utils";
import * as layoutConstants from "../constants/layout";

const loading = () => <div className=""></div>;

interface DefaultLayoutProps {
  layout?: {
    layoutType?: string;
    layoutWidth?: string;
    leftSideBarTheme?: string;
    leftSideBarType?: string;
    isOpenRightSideBar?: boolean;
  };
  children?: any;
}

const DefaultLayout = (props: DefaultLayoutProps) => {
  const {
    layout: contextLayout,
    changeLayout,
    changeTopbarTheme,
    changeSidebarTheme,
    changeLayoutColor,
  } = useLayout();

  const effectiveLayout = {
    ...contextLayout,
    ...props.layout,
  };

  // ✅ Force layout horizontal avec sidebar et topbar dark
  useEffect(() => {
    changeLayout(layoutConstants.LayoutTypes.LAYOUT_HORIZONTAL);
    changeTopbarTheme(layoutConstants.TopbarTheme.TOPBAR_THEME_DARK);
    changeSidebarTheme(layoutConstants.SideBarTheme.LEFT_SIDEBAR_THEME_DARK);
  }, [changeLayout, changeTopbarTheme, changeSidebarTheme]);

  // ✅ Détecte et applique le thème au montage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    let theme: layoutConstants.LayoutColor = layoutConstants.LayoutColor.LAYOUT_COLOR_LIGHT;

    if (savedTheme === "dark") {
      theme = layoutConstants.LayoutColor.LAYOUT_COLOR_DARK;
    } else if (savedTheme === "light") {
      theme = layoutConstants.LayoutColor.LAYOUT_COLOR_LIGHT;
    } else if (prefersDark) {
      theme = layoutConstants.LayoutColor.LAYOUT_COLOR_DARK;
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }

    // ✅ Applique le thème dans le contexte et sur le DOM
    applyTheme(theme);

    // ✅ Écoute les changements du mode système
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (e: MediaQueryListEvent) => {
      const newTheme = e.matches
        ? layoutConstants.LayoutColor.LAYOUT_COLOR_DARK
        : layoutConstants.LayoutColor.LAYOUT_COLOR_LIGHT;
      applyTheme(newTheme);
      localStorage.setItem("theme", e.matches ? "dark" : "light");
    };

    mq.addEventListener("change", handleSystemChange);
    return () => mq.removeEventListener("change", handleSystemChange);
  }, [changeLayoutColor]);

  // ✅ Fonction utilitaire pour appliquer visuellement le thème
  const applyTheme = (theme: layoutConstants.LayoutColor) => {
    changeLayoutColor(theme); // met à jour le contexte
    changeHTMLAttribute("data-bs-theme", theme); // met à jour le <html>

    document.body.classList.remove("light-mode", "dark-mode");
    document.body.classList.add(
      theme === layoutConstants.LayoutColor.LAYOUT_COLOR_DARK
        ? "dark-mode"
        : "light-mode"
    );
  };

  // ✅ Optionnel : fond d’authentification
  useEffect(() => {
    if (document.body)
      document.body.classList.add(
        "authentication-bg",
        "authentication-bg-pattern"
      );

    return () => {
      if (document.body)
        document.body.classList.remove(
          "authentication-bg",
          "authentication-bg-pattern"
        );
    };
  }, []);

  return <Suspense fallback={loading()}>{props.children}</Suspense>;
};

export default DefaultLayout;
