// layouts/RightSidebar/index.tsx
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Nav, Offcanvas, Tab } from "react-bootstrap";
import SimpleBar from "simplebar-react";

// components
import Chats from "../../components/Chats";
import Tasks from "../../components/Tasks";
import ThemeCustomizer from "../../components/ThemeCustomizer/";

import { chats, tasks } from "./data";

// Utiliser le contexte
import { useLayout } from "../../helpers/LayoutContext";
import { useRTL } from "../../hooks/useRTL"; // Import du hook RTL

const RightSideBar = () => {
  const rightBarNodeRef: any = useRef(null);
  const { layout, hideRightSidebar } = useLayout();
  const { isRTL } = useRTL(); // Utiliser le hook RTL
  
  const [showRightSideNav, setShowRightSideNav] = useState<boolean>(layout.isOpenRightSideBar);

  /**
   * Handle the click anywhere in doc
   */
  const handleOtherClick = useCallback(
    (e: any) => {
      if (layout.isOpenRightSideBar) {
        if (
          rightBarNodeRef &&
          rightBarNodeRef.current &&
          rightBarNodeRef.current.contains(e.target)
        ) {
          return;
        } else {
          hideRightSidebar();
          setShowRightSideNav(false);
        }
      }
    },
    [rightBarNodeRef, hideRightSidebar, layout.isOpenRightSideBar]
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleOtherClick, false);
    return () => {
      document.removeEventListener("mousedown", handleOtherClick, false);
    };
  }, [handleOtherClick]);

  useEffect(() => {
    setShowRightSideNav(layout.isOpenRightSideBar);
  }, [layout.isOpenRightSideBar]);

  // Déterminer le placement en fonction de la direction
  const placement = isRTL ? 'start' : 'end';

  return (
    <React.Fragment>
      <Offcanvas
        className="right-bar"
        show={showRightSideNav}
        onHide={handleOtherClick}
        placement={placement} // Utilisation conditionnelle
      >
        <div className="h-100" ref={rightBarNodeRef}>
          <SimpleBar
            style={{ maxHeight: "100%", zIndex: 10000 }}
            scrollbarMaxSize={320}
          >
            <Tab.Container
              id="left-tabs-example"
              defaultActiveKey="themecustomizer"
            >
              <Nav variant="tabs" className="nav-bordered nav-justified">
                <Nav.Item as="li">
                  <Nav.Link eventKey="chats" className="py-2 cursor-pointer">
                    <i className="mdi mdi-message-text d-block font-22 my-1"></i>
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item as="li">
                  <Nav.Link eventKey="tasks" className="py-2 cursor-pointer">
                    <i className="mdi mdi-format-list-checkbox d-block font-22 my-1"></i>
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item as="li">
                  <Nav.Link eventKey="themecustomizer" className="py-2 cursor-pointer" >
                    <i className="mdi mdi-cog-outline d-block font-22 my-1"></i>
                  </Nav.Link>
                </Nav.Item>
              </Nav>

              <Tab.Content className="p-0">
                <Tab.Pane eventKey="chats">
                  <Chats chats={chats} />
                </Tab.Pane>
                <Tab.Pane eventKey="tasks">
                  <Tasks tasks={tasks} />
                </Tab.Pane>
                <Tab.Pane eventKey="themecustomizer">
                  <ThemeCustomizer />
                </Tab.Pane>
              </Tab.Content>
            </Tab.Container>
          </SimpleBar>
        </div>
      </Offcanvas>
    </React.Fragment>
  );
};

export default RightSideBar;