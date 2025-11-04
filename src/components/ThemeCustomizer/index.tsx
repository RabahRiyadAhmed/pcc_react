// components/ThemeCustomizer/index.tsx
import React, { useState, useEffect, useCallback } from "react";

// custom hook
import { useViewport } from "../../hooks/useViewPort";

// components
import LayoutMode from "./LayoutMode";
import LayoutTypes from "./LayoutTypes";
import LayoutColor from "./LayoutColor";
import LayoutWidth from "./LayoutWidth";
import MenuPositions from "./MenuPositions";
import LeftSideBarTheme from "./LeftSideBarTheme";
import LeftSideBarType from "./LeftSideBarType";
import TwoToneIcons from "./TwoToneIcons";
import SidebarUserInfo from "./SidebarUserInfo";
import TopbarTheme from "./TopbarTheme";
import TwoColumnTheme from "./TwoColumnTheme";

// Utiliser le contexte au lieu de Redux
import { useLayout } from "../../helpers/LayoutContext";
import * as layoutConstants from "../../constants/layout";

const ThemeCustomizer = () => {
  const { width } = useViewport();
  const { layout, changeLayout, changeLayoutModes, changeLayoutColor, changeLayoutWidth, changeMenuPositions, changeSidebarTheme, changeSidebarType, toggleSidebarUserInfo, changeTopbarTheme, toggleTwoToneIcons, changeTwoColumnThemes } = useLayout();

  const [disableMenuPositions, setDisableMenuPositions] = useState<boolean>(false);
  const [disableSidebarType, setDisableSidebarType] = useState<boolean>(false);
  const [disableSidebarUser, setDisableSidebarUser] = useState<boolean>(false);
  const [disableLayoutMode, setDisableLayoutMode] = useState<boolean>(false);
  const [showTwoColumnTheme, setShowTwoColumnTheme] = useState<boolean>(false);

  /**
   * change state based on props changes
   */
  const _loadStateFromProps = useCallback(() => {
    setDisableMenuPositions(
      layout.layoutType !== layoutConstants.LayoutTypes.LAYOUT_TWO_COLUMN
    );
    setDisableLayoutMode(
      layout.layoutType !== layoutConstants.LayoutTypes.LAYOUT_HORIZONTAL
    );
    setDisableSidebarType(
      layout.layoutType !== layoutConstants.LayoutTypes.LAYOUT_HORIZONTAL &&
      layout.layoutType !== layoutConstants.LayoutTypes.LAYOUT_TWO_COLUMN &&
      width > 991
    );
    setDisableSidebarUser(
      layout.layoutType !== layoutConstants.LayoutTypes.LAYOUT_HORIZONTAL &&
      layout.layoutType !== layoutConstants.LayoutTypes.LAYOUT_TWO_COLUMN &&
      layout.layoutMode !== layoutConstants.LayoutMode.LAYOUT_DETACHED
    );
    setShowTwoColumnTheme(
      layout.layoutType === layoutConstants.LayoutTypes.LAYOUT_TWO_COLUMN
    );
  }, [layout.layoutType, width, layout.layoutMode]);

  useEffect(() => {
    _loadStateFromProps();
  }, [_loadStateFromProps]);

  /**
   * On layout change
   */
  const handleLayoutTypeChange = (value: any) => {
    changeLayout(value);
  };

  const handleLayoutModeChange = (value: any) => {
    changeLayoutModes(value);
  };

  const handleTwoColumnThemeChange = (value: any) => {
    changeTwoColumnThemes(value);
  };

  /**
   * Change the layout color
   */
  const handleLayoutColorChange = (value: any) => {
    changeLayoutColor(value);
  };

  /**
   * Change the width mode
   */
  const handleWidthModeChange = (value: any) => {
    changeLayoutWidth(value);
  };

  /*
   * Change menus position
   */
  const handleMenuPositionChange = (value: any) => {
    changeMenuPositions(value);
  };

  /**
   * Changes the theme
   */
  const handleLeftSidebarThemeChange = (value: any) => {
    changeSidebarTheme(value);
  };

  /**
   * Change the leftsiderbar type
   */
  const handleLeftSiderbarTypeChange = (value: any) => {
    changeSidebarType(value);
  };

  /**
   * Toggle the two-icon-mode
   */
  const handleTwoToneIconsToggle = (value: any) => {
    toggleTwoToneIcons(value);
  };

  /*
   * Toggle the leftsidebar use info
   */
  const handleLeftSidebarUserInfoToggle = (value: any) => {
    toggleSidebarUserInfo(value);
  };

  /*
   * Change topbar theme
   */
  const handleTopBarThemeChange = (value: any) => {
    changeTopbarTheme(value);
  };

  /**
   * Reset everything
   */
  const reset = () => {
    handleLayoutModeChange(layoutConstants.LayoutMode.LAYOUT_DEFAULT);
    handleTwoColumnThemeChange(layoutConstants.TwoColumnTheme.TWOCOLUMN_LIGHT);
    handleLayoutTypeChange(layoutConstants.LayoutTypes.LAYOUT_TWO_COLUMN);
    handleLayoutColorChange(layoutConstants.LayoutColor.LAYOUT_COLOR_LIGHT);
    handleWidthModeChange(layoutConstants.LayoutWidth.LAYOUT_WIDTH_FLUID);
    handleMenuPositionChange(layoutConstants.MenuPositions.MENU_POSITION_FIXED);
    handleLeftSidebarThemeChange(
      layoutConstants.SideBarTheme.LEFT_SIDEBAR_THEME_LIGHT
    );
    handleLeftSidebarUserInfoToggle(false);
    handleTwoToneIconsToggle(false);
    handleTopBarThemeChange(layoutConstants.TopbarTheme.TOPBAR_THEME_LIGHT);
    handleLeftSiderbarTypeChange(
      layoutConstants.SideBarTypes.LEFT_SIDEBAR_TYPE_DEFAULT
    );
  };

  return (
    <React.Fragment>
      <h6 className="fw-medium px-3 m-0 py-2 font-13 text-uppercase bg-light">
        <span className="d-block py-1">Theme Settings</span>
      </h6>
      <div className="p-3">
        <div className="alert alert-warning" role="alert">
          <strong>Customize </strong> the overall color scheme, sidebar menu,
          etc.
        </div>

        {/* Layouts */}
        <LayoutTypes
          changeLayoutType={handleLayoutTypeChange}
          layoutType={layout.layoutType}
          layoutConstants={layoutConstants.LayoutTypes}
        />

        {/* Layout Modes */}
        {disableLayoutMode && (
          <LayoutMode
            changeLayoutMode={handleLayoutModeChange}
            layoutMode={layout.layoutMode}
            layoutConstants={layoutConstants.LayoutMode}
          />
        )}

        <LayoutColor
          changeLayoutColorScheme={handleLayoutColorChange}
          layoutColor={layout.layoutColor}
          layoutConstants={layoutConstants.LayoutColor}
        />

        {/* Width */}
        <LayoutWidth
          changeWidthMode={handleWidthModeChange}
          layoutWidth={layout.layoutWidth}
          layoutConstants={layoutConstants.LayoutWidth}
        />

        {/* Menu Posiotions */}
        {disableMenuPositions && (
          <MenuPositions
            menuPosition={layout.menuPosition}
            changeMenuPosition={handleMenuPositionChange}
            layoutConstants={layoutConstants.MenuPositions}
          />
        )}

        {/* Left Sidebar */}
        <LeftSideBarTheme
          changeLeftSidebarTheme={handleLeftSidebarThemeChange}
          leftSideBarTheme={layout.leftSideBarTheme}
          layoutConstants={layoutConstants.SideBarTheme}
        />

        {/* Left Sidebar Size */}
        {disableSidebarType && (
          <LeftSideBarType
            changeLeftSiderbarType={handleLeftSiderbarTypeChange}
            leftSideBarType={layout.leftSideBarType}
            layoutConstants={layoutConstants.SideBarTypes}
          />
        )}

        {showTwoColumnTheme && (
          <TwoColumnTheme
            changeTwoColumnTheme={handleTwoColumnThemeChange}
            twoColumnTheme={layout.twoColumnTheme}
            layoutConstants={layoutConstants.TwoColumnTheme}
          />
        )}

        {/* tow-tone icons */}
        <TwoToneIcons
          toggleTwoToneIconsMode={handleTwoToneIconsToggle}
          showTwoToneIcons={layout.showTwoToneIcons}
        />

        {/* Topbar */}
        <TopbarTheme
          changeTopBarTheme={handleTopBarThemeChange}
          topbarTheme={layout.topbarTheme}
          layoutConstants={layoutConstants.TopbarTheme}
        />

        {/* User Info */}
        {disableSidebarUser && (
          <SidebarUserInfo
            toggleLeftSidebarUserInfo={handleLeftSidebarUserInfoToggle}
            showSidebarUserInfo={layout.showSidebarUserInfo}
          />
        )}

        <div className="d-grid mt-4">
          <button
            className="btn btn-primary"
            id="resetBtn"
            onClick={() => reset()}
          >
            Reset to Default
          </button>
        </div>
      </div>
    </React.Fragment>
  );
};

export default ThemeCustomizer;