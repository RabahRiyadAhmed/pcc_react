import React, { Suspense, useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { LayoutTypes, SideBarTypes } from "../../constants/layout";
import { changeHTMLAttribute } from "../../utils";
import { useViewport } from "../../hooks/useViewPort";
import { useLayout } from "../../helpers/LayoutContext";

const Topbar = React.lazy(() => import("../Topbar"));
const LeftSidebar = React.lazy(() => import("./LeftSidebar"));
const Footer = React.lazy(() => import("../Footer"));
const RightSidebar = React.lazy(() => import("../RightSidebar"));

const loading = () => <div className="text-center"></div>;

interface VerticalLayoutProps {
  children?: any;
}

const TwoColumnLayout = ({ children }: VerticalLayoutProps) => {
  const { layout, changeSidebarType } = useLayout();
  const { width } = useViewport();

  const [isMenuOpened, setIsMenuOpened] = useState<boolean>(false);

  useEffect(() => {
    if (width < 1140) {
      changeSidebarType(SideBarTypes.LEFT_SIDEBAR_TYPE_FULL);
    } else if (width >= 1140) {
      changeSidebarType(SideBarTypes.LEFT_SIDEBAR_TYPE_DEFAULT);
    }
  }, [width, changeSidebarType]);

  useEffect(() => {
    changeHTMLAttribute("data-layout", LayoutTypes.LAYOUT_TWO_COLUMN);
  }, []);

  useEffect(() => {
    changeHTMLAttribute("data-two-column-color", layout.twoColumnTheme);
  }, [layout.twoColumnTheme]);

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
    changeHTMLAttribute("data-menu-color", layout.leftSideBarTheme);
  }, [layout.leftSideBarTheme]);

  useEffect(() => {
    changeHTMLAttribute("data-topbar-color", layout.topbarTheme);
  }, [layout.topbarTheme]);

  useEffect(() => {
    changeHTMLAttribute("data-sidenav-size", layout.leftSideBarType);
  }, [layout.leftSideBarType]);

  useEffect(() => {
    changeHTMLAttribute("data-menu-icon", layout.showTwoToneIcons ? "twotones" : "default");
  }, [layout.showTwoToneIcons]);

  const openMenu = () => {
    setIsMenuOpened((prevState) => !prevState);
    if (document.body) {
      if (isMenuOpened) {
        document.body.classList.add("sidebar-enable");
      } else {
        document.body.classList.remove("sidebar-enable");
      }
    }
  };

  return (
    <>
      <div id="wrapper" className="menuitem-active">
        <Suspense fallback={loading()}>
          <LeftSidebar />
        </Suspense>

        <div className="content-page">
          <Suspense fallback={loading()}>
            <Topbar openLeftMenuCallBack={openMenu} topbarDark={true} />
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

export default TwoColumnLayout;