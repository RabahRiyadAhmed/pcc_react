// layouts/Horizontal/index.tsx
import React, { Suspense, useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { LayoutTypes, SideBarTypes } from "../../constants/layout";
import { changeHTMLAttribute } from "../../utils";
import { useViewport } from "../../hooks/useViewPort";
import { useLayout } from "../../helpers/LayoutContext";

const Topbar = React.lazy(() => import("../Topbar"));
const Navbar = React.lazy(() => import("./Navbar"));
const Footer = React.lazy(() => import("../Footer"));
const RightSidebar = React.lazy(() => import("../RightSidebar"));

const loading = () => <div className="text-center"></div>;

interface HorizontalLayoutProps {
  children?: any;
}

const HorizontalLayout = ({ children }: HorizontalLayoutProps) => {
  const { layout, changeLayout, changeSidebarType } = useLayout();
  const { width } = useViewport();

  const [isMenuOpened, setIsMenuOpened] = useState<boolean>(false);

  // CORRECTION : Utiliser useCallback pour éviter les boucles infinies
  const handleLayoutChange = React.useCallback(() => {
    if (width < 1140) {
      changeLayout(LayoutTypes.LAYOUT_VERTICAL);
      changeSidebarType(SideBarTypes.LEFT_SIDEBAR_TYPE_FULL);
    } else if (width >= 1140) {
      changeLayout(LayoutTypes.LAYOUT_HORIZONTAL);
    }
  }, [width, changeLayout, changeSidebarType]);

  useEffect(() => {
    handleLayoutChange();
  }, [handleLayoutChange]);

  useEffect(() => {
    changeHTMLAttribute("data-layout", LayoutTypes.LAYOUT_HORIZONTAL);
  }, []);

  // CORRECTION : Éviter les dépendances qui changent trop souvent
  useEffect(() => {
    changeHTMLAttribute("data-menu-color", layout.leftSideBarTheme);
  }, [layout.leftSideBarTheme]);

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
    changeHTMLAttribute("data-menu-icon", layout.showTwoToneIcons ? "twotones" : "default");
  }, [layout.showTwoToneIcons]);

  useEffect(() => {
    changeHTMLAttribute("data-topbar-color", layout.topbarTheme);
  }, [layout.topbarTheme]);

  const openMenu = () => {
    setIsMenuOpened(!isMenuOpened);
    if (document.body) {
      if (isMenuOpened) {
        document.body.classList.remove("sidebar-enable");
      } else {
        document.body.classList.add("sidebar-enable");
      }
    }
  };

  return (
    <>
      <div id="wrapper">
        <Suspense fallback={loading()}>
          <Navbar isMenuOpened={isMenuOpened} />
        </Suspense>

        <div className="content-page">
          <Suspense fallback={loading()}>
            <Topbar openLeftMenuCallBack={openMenu} topbarDark={false} />
          </Suspense>

          <div className="content">
            <Container fluid>
              <Suspense fallback={loading()}>{children}</Suspense>
            </Container>
          </div>

          <Suspense fallback={loading()}>
            <Footer />
          </Suspense>

          {layout.isOpenRightSideBar && (
            <Suspense fallback={loading()}>
              <RightSidebar />
            </Suspense>
          )}
        </div>
      </div>
    </>
  );
};

export default HorizontalLayout;