import React, { useEffect } from "react";
import { Container, Row, Col, Card ,Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useLayout } from "../../helpers/LayoutContext";
import { LayoutColor } from "../../constants/layout";
import LanguageDropdown from "../../components/LanguageDropdown";
import LogoDark from "../../assets/images/simple-logo.png";
import LogoLight from "../../assets/images/simple-logo.png";

interface AccountLayoutProps {
  helpText?: string;
  bottomLinks?: any;
  isCombineForm?: boolean;
  children?: any;
}

const AuthLayout = ({
  helpText,
  bottomLinks,
  children,
  isCombineForm,
}: AccountLayoutProps) => {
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
 const { layout, changeLayoutColor } = useLayout();
  const isDarkMode = layout.layoutColor === LayoutColor.LAYOUT_COLOR_DARK ;
 const toggleTheme = () => {
    changeLayoutColor(
      isDarkMode
        ? LayoutColor.LAYOUT_COLOR_LIGHT
        : LayoutColor.LAYOUT_COLOR_DARK
    );
  };
  return (
    <>
      <div className="account-pages mt-5 mb-5">
        <Container>
          <Row className="justify-content-center">
            <Col md={8} lg={6} xl={isCombineForm ? 9 : 4}>
              <Card className="bg-pattern">
                <Card.Body className="p-4">
                  <div className="text-center w-75 m-auto">
                     <div className="d-flex justify-content-between align-items-center mb-3">
                  <LanguageDropdown />
                  <Button
                    variant={isDarkMode ? "outline-light" : "outline-dark"}
                    size="sm"
                    onClick={toggleTheme}
                  >
                    {isDarkMode ? "☀️" : "🌙"}
                  </Button>
                </div>
                    <div className="auth-brand">
                      <Link to="/" className="logo logo-dark text-center">
                        <span className="logo-lg">
                          <img src={LogoDark} alt="" height="200" />
                        </span>
                      </Link>

                      <Link to="/" className="logo logo-light text-center">
                        <span className="logo-lg">
                          <img src={LogoLight} alt="" height="200" />
                        </span>
                      </Link>
                    </div>
                    <p className="text-muted mb-4 mt-3">{helpText}</p>
                  </div>
                  {children}
                </Card.Body>
              </Card>

              {/* bottom links */}
              {bottomLinks}
            </Col>
          </Row>
        </Container>
      </div>

     
    </>
  );
};

export default AuthLayout;
