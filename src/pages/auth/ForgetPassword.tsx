// pages/auth/ForgetPassword.tsx
import React, { useState } from "react";
import { Button, Alert, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";

// components
import { VerticalForm, FormInput } from "../../components/";
import AuthLayout from "./AuthLayout";
import { APICore } from "../../helpers/api/apiCore";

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
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  const api = new APICore();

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
  const onSubmit = async (formData: UserData) => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // Appel API pour la réinitialisation du mot de passe
      const response = await api.create('/forgot-password/', {
        username: formData.username
      });
      
      if (response.data && response.data.success) {
        setSuccess(response.data.message || "Password reset instructions have been sent to your email.");
      } else {
        throw new Error(response.data?.message || 'Password reset failed');
      }
    } catch (err: any) {
      setError(err.message || 'Password reset failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthLayout
        helpText={t(
          "Enter your email address and we'll send you an email with instructions to reset your password."
        )}
        bottomLinks={<BottomLink />}
      >
        {success && (
          <Alert variant="success">{success}</Alert>
        )}

        {error && (
          <Alert variant="danger" className="my-2">
            {error}
          </Alert>
        )}

        {!success && (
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
                {loading ? t("Sending...") : t("Reset Password")}
              </Button>
            </div>
          </VerticalForm>
        )}
      </AuthLayout>
    </>
  );
};

export default ForgetPassword;