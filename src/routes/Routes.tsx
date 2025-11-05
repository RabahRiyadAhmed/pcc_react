// routes/Routes.tsx
import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { LayoutTypes,LayoutColor } from "../constants/layout";
import DefaultLayout from "../layouts/Default";
import VerticalLayout from "../layouts/Vertical";
import DetachedLayout from "../layouts/Detached";
import HorizontalLayout from "../layouts/Horizontal/";
import TwoColumnLayout from "../layouts/TwoColumn/";
import {
  authProtectedFlattenRoutes,
  publicProtectedFlattenRoutes,
} from "./index";
import { APICore } from "../helpers/api/apiCore";
import { useAuth } from "../helpers/AuthContext";
import { useLayout } from "../helpers/LayoutContext";
import Spinner from "../components/Spinner";
import { useTranslation } from "react-i18next";

interface IRoutesProps { }



const AllRoutes = (props: IRoutesProps) => {
  const { layout } = useLayout();
  const { auth, isLoading } = useAuth(); // Récupérer isLoading
  const api = new APICore();
  const { t } = useTranslation();
  const isDarkMode = layout.layoutColor === LayoutColor.LAYOUT_COLOR_DARK ;

  const getLayout = () => {
    let layoutCls = TwoColumnLayout;

    switch (layout.layoutType) {
      case LayoutTypes.LAYOUT_HORIZONTAL:
        layoutCls = HorizontalLayout;
        break;
      case LayoutTypes.LAYOUT_DETACHED:
        layoutCls = DetachedLayout;
        break;
      case LayoutTypes.LAYOUT_VERTICAL:
        layoutCls = VerticalLayout;
        break;
      default:
        layoutCls = TwoColumnLayout;
        break;
    }
    return layoutCls;
  };

  let Layout = getLayout();

  // Afficher le spinner seulement pendant le chargement initial
  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          backgroundColor: isDarkMode ? "#1e1e2d" : "#f8f9fa",
          color: isDarkMode ? "#f1f1f1" : "#333",
          transition: "background-color 0.3s ease",
        }}
      >
        <Spinner type="grow" color="primary" size="lg" className="mb-3" />
        <p style={{ fontSize: "1.25rem" }}>
          {t("Please wait while the page loads...")}
        </p>
      </div>
    );
  }

  return (
    <React.Fragment>
      <Routes>
        <Route>
          {publicProtectedFlattenRoutes.map((route, idx) => (
            <Route
              path={route.path}
              element={
                <DefaultLayout {...props}>
                  {route.element}
                </DefaultLayout>
              }
              key={idx}
            />
          ))}
        </Route>

        <Route>
          {authProtectedFlattenRoutes.map((route, idx) => (
            <Route
              path={route.path}
              element={
                // Utiliser l'état auth au lieu de api.isUserAuthenticated()
                !auth ? (
                  <Navigate
                    to={{
                      pathname: "/auth/login",
                      search: "next=" + route.path,
                    }}
                    replace
                  />
                ) : (
                  <Layout {...props}>{route.element}</Layout>
                )
              }
              key={idx}
            />
          ))}
        </Route>
      </Routes>
    </React.Fragment>
  );
};

export default AllRoutes;