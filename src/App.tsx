// App.tsx
import React from "react";
import AllRoutes from "./routes/Routes";
import { AuthProvider } from './helpers/AuthContext';
import { LayoutProvider } from './helpers/LayoutContext';


import './assets/scss/Saas.scss';
import './assets/scss/Landing.scss';
import "./assets/scss/Icons.scss";

const App = () => {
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