import React from "react";
import { Link } from "react-router-dom";
import SimpleBar from "simplebar-react";
import FeatherIcon from "feather-icons-react";
import classNames from "classnames";

import logo from "../../assets/images/logo-sm.png";
import { useRTL } from "../../hooks/useRTL";

interface Item {
  key: string;
  label: string;
  isTitle?: boolean;
  icon?: string;
  url?: string;
  badge?: {
    variant: string;
    text: string;
  };
  parentKey?: string;
  target?: string;
  children?: Item[];
}

interface AppMenuProps {
  menuItems: Item[];
  toggleMenu: (item: Item, show: boolean) => void;
  activeMenuItems: string[];
}

const IconMenu = ({ menuItems, toggleMenu, activeMenuItems }: AppMenuProps) => {
  const { isRTL } = useRTL();

  const onMenuItemClick = (e: any, menuItem: Item) => {
    const hasChildren = menuItem.children! && menuItem.children.length;
    if (hasChildren) {
      e.preventDefault();
    }
    toggleMenu(menuItem, true);
  };

  return (
    <>
      <div className="sidebar-icon-menu">
        <div className="logo-box">
          <Link to="/">
            <img src={logo} alt="small logo" height="28" />
          </Link>
        </div>
        <SimpleBar className="h-100">
          <ul 
            className="menu" 
            id="two-col-sidenav-main"
            style={isRTL ? { direction: 'ltr' } : { direction: 'ltr' }}
          >
            {(menuItems || []).map((item, index) => {
              const activeParent =
                activeMenuItems &&
                activeMenuItems.length &&
                activeMenuItems[activeMenuItems.length - 1] === item["key"];
              return (
                <li key={index} className="menu-item nav-link-ref">
                  <Link
                    className={classNames("menu-link nav-link-ref", {
                      active: activeParent,
                    })}
                    to={item.children! ? "/#" : item.url!}
                    data-bs-title={item.label}
                    data-bs-toggle="tooltip"
                    data-bs-placement={isRTL ? "left" : "right"}
                    data-bs-trigger="hover"
                    data-menu-key={item.key}
                    onClick={(e: any) => {
                      onMenuItemClick(e, item);
                    }}
                    style={isRTL ? { 
                      direction: 'rtl',
                      textAlign: 'center'
                    } : { 
                      direction: 'ltr',
                      textAlign: 'center'
                    }}
                  >
                    <span className="menu-icon">
                      <FeatherIcon 
                        icon={item.icon} 
                        style={{ 
                          color: activeParent ? 
                            'var(--twocolumn-iconview-item-active-color, #ffffff)' : 
                            'var(--twocolumn-iconview-item-color, #6c757d)',
                          opacity: 1,
                          visibility: 'visible'
                        }} 
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </SimpleBar>
      </div>
    </>
  );
};

export default IconMenu;