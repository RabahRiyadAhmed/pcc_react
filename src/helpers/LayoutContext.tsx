// helpers/LayoutContext.tsx
import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import * as layoutConstants from '../constants/layout';

interface LayoutState {
  twoColumnTheme: layoutConstants.TwoColumnTheme;
  layoutMode: layoutConstants.LayoutMode;
  layoutType: layoutConstants.LayoutTypes;
  layoutColor: layoutConstants.LayoutColor;
  layoutWidth: layoutConstants.LayoutWidth;
  menuPosition: layoutConstants.MenuPositions;
  leftSideBarTheme: layoutConstants.SideBarTheme;
  leftSideBarType: layoutConstants.SideBarTypes;
  showTwoToneIcons: boolean;
  showSidebarUserInfo: boolean;
  topbarTheme: layoutConstants.TopbarTheme;
  isOpenRightSideBar: boolean;
}

interface LayoutContextType {
  layout: LayoutState;
  changeLayout: (layout: layoutConstants.LayoutTypes) => void;
  changeLayoutModes: (mode: layoutConstants.LayoutMode) => void;
  changeLayoutColor: (color: layoutConstants.LayoutColor) => void;
  changeLayoutWidth: (width: layoutConstants.LayoutWidth) => void;
  changeMenuPositions: (position: layoutConstants.MenuPositions) => void;
  changeSidebarTheme: (theme: layoutConstants.SideBarTheme) => void;
  changeSidebarType: (type: layoutConstants.SideBarTypes) => void;
  toggleSidebarUserInfo: (show: boolean) => void;
  changeTopbarTheme: (theme: layoutConstants.TopbarTheme) => void;
  toggleTwoToneIcons: (show: boolean) => void;
  changeTwoColumnThemes: (theme: layoutConstants.TwoColumnTheme) => void;
  showRightSidebar: () => void;
  hideRightSidebar: () => void;
}

const initialState: LayoutState = {
  twoColumnTheme: layoutConstants.TwoColumnTheme.TWOCOLUMN_LIGHT,
  layoutMode: layoutConstants.LayoutMode.LAYOUT_DEFAULT,
  layoutType: layoutConstants.LayoutTypes.LAYOUT_VERTICAL,
  layoutColor: layoutConstants.LayoutColor.LAYOUT_COLOR_LIGHT,
  layoutWidth: layoutConstants.LayoutWidth.LAYOUT_WIDTH_FLUID,
  menuPosition: layoutConstants.MenuPositions.MENU_POSITION_FIXED,
  leftSideBarTheme: layoutConstants.SideBarTheme.LEFT_SIDEBAR_THEME_LIGHT,
  leftSideBarType: layoutConstants.SideBarTypes.LEFT_SIDEBAR_TYPE_DEFAULT,
  showTwoToneIcons: false,
  showSidebarUserInfo: false,
  topbarTheme: layoutConstants.TopbarTheme.TOPBAR_THEME_DARK,
  isOpenRightSideBar: false,
};

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export const useLayout = () => {
  const context = useContext(LayoutContext);
  if (context === undefined) {
    throw new Error('useLayout must be used within a LayoutProvider');
  }
  return context;
};

interface LayoutProviderProps {
  children: ReactNode;
}

export const LayoutProvider: React.FC<LayoutProviderProps> = ({ children }) => {
  const [layout, setLayout] = useState<LayoutState>(initialState);

  // CORRECTION : Utiliser useCallback pour toutes les fonctions
  const changeLayout = useCallback((layoutType: layoutConstants.LayoutTypes) => {
    setLayout(prev => ({ ...prev, layoutType }));
  }, []);

  const changeLayoutModes = useCallback((layoutMode: layoutConstants.LayoutMode) => {
    setLayout(prev => ({ ...prev, layoutMode }));
  }, []);

  const changeLayoutColor = useCallback((layoutColor: layoutConstants.LayoutColor) => {
    setLayout(prev => ({ ...prev, layoutColor }));
  }, []);

  const changeLayoutWidth = useCallback((layoutWidth: layoutConstants.LayoutWidth) => {
    setLayout(prev => ({ ...prev, layoutWidth }));
  }, []);

  const changeMenuPositions = useCallback((menuPosition: layoutConstants.MenuPositions) => {
    setLayout(prev => ({ ...prev, menuPosition }));
  }, []);

  const changeSidebarTheme = useCallback((leftSideBarTheme: layoutConstants.SideBarTheme) => {
    setLayout(prev => ({ ...prev, leftSideBarTheme }));
  }, []);

  const changeSidebarType = useCallback((leftSideBarType: layoutConstants.SideBarTypes) => {
    setLayout(prev => ({ ...prev, leftSideBarType }));
  }, []);

  const toggleSidebarUserInfo = useCallback((showSidebarUserInfo: boolean) => {
    setLayout(prev => ({ ...prev, showSidebarUserInfo }));
  }, []);

  const changeTopbarTheme = useCallback((topbarTheme: layoutConstants.TopbarTheme) => {
    setLayout(prev => ({ ...prev, topbarTheme }));
  }, []);

  const toggleTwoToneIcons = useCallback((showTwoToneIcons: boolean) => {
    setLayout(prev => ({ ...prev, showTwoToneIcons }));
  }, []);

  const changeTwoColumnThemes = useCallback((twoColumnTheme: layoutConstants.TwoColumnTheme) => {
    setLayout(prev => ({ ...prev, twoColumnTheme }));
  }, []);

  const showRightSidebar = useCallback(() => {
    setLayout(prev => ({ ...prev, isOpenRightSideBar: true }));
  }, []);

  const hideRightSidebar = useCallback(() => {
    setLayout(prev => ({ ...prev, isOpenRightSideBar: false }));
  }, []);

  useEffect(() => {
    const savedLayout = localStorage.getItem('app-layout');
    if (savedLayout) {
      try {
        setLayout(JSON.parse(savedLayout));
      } catch (error) {
        console.error('Error loading layout from localStorage:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('app-layout', JSON.stringify(layout));
  }, [layout]);

  const value: LayoutContextType = {
    layout,
    changeLayout,
    changeLayoutModes,
    changeLayoutColor,
    changeLayoutWidth,
    changeMenuPositions,
    changeSidebarTheme,
    changeSidebarType,
    toggleSidebarUserInfo,
    changeTopbarTheme,
    toggleTwoToneIcons,
    changeTwoColumnThemes,
    showRightSidebar,
    hideRightSidebar,
  };

  return (
    <LayoutContext.Provider value={value}>
      {children}
    </LayoutContext.Provider>
  );
};