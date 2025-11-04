// layouts/Default.tsx
import React, { useEffect, Suspense } from "react";
import { useLayout } from "../helpers/LayoutContext";
import { changeHTMLAttribute } from "../utils";

const loading = () => <div className=""></div>;

interface DefaultLayoutProps {
  layout?: {
    layoutType?: string;
    layoutWidth?: string;
    leftSideBarTheme?: string;
    leftSideBarType?: string;
    isOpenRightSideBar?: boolean;
  };
  children?: any;
}

const DefaultLayout = (props: DefaultLayoutProps) => {
  const { layout: contextLayout } = useLayout();

  const effectiveLayout = {
    ...contextLayout,
    ...props.layout
  };

  useEffect(() => {
    changeHTMLAttribute("data-bs-theme", effectiveLayout.layoutColor);
  }, [effectiveLayout.layoutColor]);

  useEffect(() => {
    if (document.body)
      document.body.classList.add(
        "authentication-bg",
        "authentication-bg-pattern"
      );

    return () => {
      if (document.body)
        document.body.classList.remove(
          "authentication-bg",
          "authentication-bg-pattern"
        );
    };
  }, []);

  const children = props["children"] || null;

  return (
    <>
      <Suspense fallback={loading()}>{children}</Suspense>
    </>
  );
};

export default DefaultLayout;