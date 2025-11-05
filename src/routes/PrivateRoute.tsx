import React, { ReactNode } from "react";
import { Route, Navigate } from "react-router-dom";

import { useAuth } from "../helpers/AuthContext";
interface PrivateRouteProps {
  children: ReactNode; // Les enfants à rendre si l'utilisateur est authentifié
}
const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
 const { auth, isLoading } = useAuth(); 

  // Si auth est null, afficher un indicateur de chargement
  if (isLoading) {
    return <div>Loading...</div>;
  }

  // Si l'utilisateur est authentifié, afficher la page demandée
  if (auth?.token) {
    return <>{children}</>;
  }

  // Si l'utilisateur n'est pas authentifié, rediriger vers la page de login
  return <Navigate to="/auth/login" />;
};

export default PrivateRoute;
