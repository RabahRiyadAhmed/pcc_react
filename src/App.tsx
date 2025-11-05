// App.tsx
import React from "react";
import AllRoutes from "./routes/Routes";
import { AuthProvider } from './helpers/AuthContext';
import { LayoutProvider } from './helpers/LayoutContext';
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import './assets/scss/Saas.scss';
import './assets/scss/Landing.scss';
import "./assets/scss/Icons.scss";

const App = () => {

    const { i18n } = useTranslation();

  useEffect(() => {
    // Appliquer automatiquement le sens de lecture au chargement
    document.documentElement.setAttribute("dir", i18n.dir());
    document.documentElement.setAttribute("lang", i18n.language);
  }, [i18n.language]);

  return (
    <AuthProvider>
      <LayoutProvider>
        <React.Fragment>
          <AllRoutes />
        </React.Fragment>
      </LayoutProvider>
    </AuthProvider>
  );
};

export default App;