import React, { useEffect } from "react";
import { Button, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

// Utiliser le contexte au lieu de Redux
import { useAuth } from "../../helpers/AuthContext";

// components
import { VerticalForm, FormInput } from "../../components";

import AuthLayout from "./AuthLayout";

interface UserData {
  username: string;
}

/* bottom links */
const BottomLink = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer footer-alt">
      <p className="text-muted">
        {t("Back to")}{" "}
        <Link to={"/auth/login2"} className="text-muted ms-1">
          <b>{t("Log in")}</b>
        </Link>
      </p>
    </footer>
  );
};

const ForgetPassword2 = () => {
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
      <AuthLayout bottomLinks={<BottomLink />}>
        <h4 className="mt-0">{t("Recover Password")}</h4>
        <p className="text-muted mb-4">
          {t(
            "Enter your email address and we'll send you an email with instructions to reset your password"
          )}
        </p>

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
              placeholder={t("Enter your Username")}
              containerClass={"mb-3"}
            />

            <div className="mb-0 text-center d-grid">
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

export default ForgetPassword2;