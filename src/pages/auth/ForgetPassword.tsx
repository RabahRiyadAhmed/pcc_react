// pages/auth/ForgetPassword.tsx
import React, { useEffect } from "react";
import { Button, Alert, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";

// Utiliser le contexte au lieu de Redux
import { useAuth } from "../../helpers/AuthContext";

// components
import { VerticalForm, FormInput } from "../../components/";

import AuthLayout from "./AuthLayout";

interface UserData {
  username: string;
}

/* bottom link */
const BottomLink = () => {
  const { t } = useTranslation();

  return (
    <Row className="mt-3">
      <Col className="text-center">
        <p className="text-white-50">
          {t("Back to")}{" "}
          <Link to={"/auth/login"} className="text-white ms-1">
            <b>{t("Log in")}</b>
          </Link>
        </p>
      </Col>
    </Row>
  );
};

const ForgetPassword = () => {
  const { t } = useTranslation();
  const { resetAuth, forgotPassword, loading, passwordReset, resetPasswordSuccess, error } = useAuth();

  useEffect(() => {
    resetAuth();
  }, [resetAuth]);

  /*
   * form validation schema
   */
  const schemaResolver = yupResolver(
    yup.object().shape({
      username: yup.string().required(t("Please enter Username")),
    })
  );

  /*
   * handle form submission
   */
  const onSubmit = (formData: UserData) => {
    forgotPassword(formData["username"]);
  };

  return (
    <>
      <AuthLayout
        helpText={t(
          "Enter your email address and we'll send you an email with instructions to reset your password."
        )}
        bottomLinks={<BottomLink />}
      >
        {resetPasswordSuccess && (
          <Alert variant="success">{resetPasswordSuccess.message}</Alert>
        )}

        {error && (
          <Alert variant="danger" className="my-2">
            {error}
          </Alert>
        )}

        {!passwordReset && (
          <VerticalForm onSubmit={onSubmit} resolver={schemaResolver}>
            <FormInput
              label={t("Username")}
              type="text"
              name="username"
              placeholder={t("Enter your username")}
              containerClass={"mb-3"}
            />

            <div className="d-grid text-center">
              <Button variant="primary" type="submit" disabled={loading}>
                {t("Reset Password")}
              </Button>
            </div>
          </VerticalForm>
        )}
      </AuthLayout>
    </>
  );
};

export default ForgetPassword;