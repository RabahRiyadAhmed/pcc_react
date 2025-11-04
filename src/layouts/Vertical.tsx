// layouts/Vertical.tsx
import React, { Suspense, useEffect, useState, useCallback } from "react";
import { Container } from "react-bootstrap";
import { LayoutTypes, SideBarTypes } from "../constants/layout";
import { changeHTMLAttribute } from "../utils";
import { useViewport } from "../hooks/useViewPort";
import { useLayout } from "../helpers/LayoutContext";

const Topbar = React.lazy(() => import("./Topbar"));
const LeftSidebar = React.lazy(() => import("./LeftSidebar"));
const Footer = React.lazy(() => import("./Footer"));
const RightSidebar = React.lazy(() => import("./RightSidebar"));

const loading = () => <div className=""></div>;

interface VerticalLayoutProps {
  children?: any;
}

const VerticalLayout = ({ children }: VerticalLayoutProps) => {
  const { layout, changeSidebarType } = useLayout();
  const { width } = useViewport();

  const [isMenuOpened, setIsMenuOpened] = useState<boolean>(false);

  // CORRECTION : Utiliser useCallback pour éviter les boucles
  const handleSidebarChange = useCallback(() => {
    if (width < 1140) {
      changeSidebarType(SideBarTypes.LEFT_SIDEBAR_TYPE_FULL);
    } else if (width >= 1140) {
      changeSidebarType(SideBarTypes.LEFT_SIDEBAR_TYPE_DEFAULT);
      document.getElementsByTagName("html")[0].classList.remove("sidebar-enable");
    }
  }, [width, changeSidebarType]);

  useEffect(() => {
    handleSidebarChange();
  }, [handleSidebarChange]);

  useEffect(() => {
    changeHTMLAttribute("data-layout", LayoutTypes.LAYOUT_VERTICAL);
  }, []);

  useEffect(() => {
    changeHTMLAttribute("data-layout-mode", layout.layoutMode);
  }, [layout.layoutMode]);

  useEffect(() => {
    changeHTMLAttribute("data-bs-theme", layout.layoutColor);
  }, [layout.layoutColor]);

  useEffect(() => {
    changeHTMLAttribute("data-layout-width", layout.layoutWidth);
  }, [layout.layoutWidth]);

  useEffect(() => {
    changeHTMLAttribute("data-menu-position", layout.menuPosition);
  }, [layout.menuPosition]);

  useEffect(() => {
    changeHTMLAttribute("data-menu-color", layout.leftSideBarTheme);
  }, [layout.leftSideBarTheme]);

  useEffect(() => {
    changeHTMLAttribute("data-sidenav-size", layout.leftSideBarType);
  }, [layout.leftSideBarType]);

  useEffect(() => {
    changeHTMLAttribute("data-topbar-color", layout.topbarTheme);
  }, [layout.topbarTheme]);

  useEffect(() => {
    changeHTMLAttribute("data-menu-icon", layout.showTwoToneIcons ? "twotones" : "default");
  }, [layout.showTwoToneIcons]);

  // CORRECTION : Convertir en string
  useEffect(() => {
    changeHTMLAttribute("data-sidenav-user", layout.showSidebarUserInfo.toString());
  }, [layout.showSidebarUserInfo]);

  const openMenu = () => {
    setIsMenuOpened((prevState) => !prevState);

    if (document.body) {
      if (isMenuOpened) {
        document.body.classList.remove("sidebar-enable");
      } else {
        document.body.classList.add("sidebar-enable");
      }
    }
  };

  const isCondensed: boolean =
    layout.leftSideBarType === SideBarTypes.LEFT_SIDEBAR_TYPE_CONDENSED;

  return (
    <>
      <div id="wrapper">
        <Suspense fallback={loading()}>
          <LeftSidebar isCondensed={isCondensed} hideLogo={false} />
        </Suspense>

        <div className="content-page">
          <Suspense fallback={loading()}>
            <Topbar openLeftMenuCallBack={openMenu} />
          </Suspense>

          <div className="content">
            <Container fluid>
              <Suspense fallback={loading()}>{children}</Suspense>
            </Container>
          </div>

          <Suspense fallback={loading()}>
            <Footer />
          </Suspense>
        </div>
      </div>
      {layout.isOpenRightSideBar && (
        <Suspense fallback={loading()}>
          <RightSidebar />
        </Suspense>
      )}
    </>
  );
};
export default VerticalLayout;