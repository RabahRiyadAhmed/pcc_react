// components/Login.tsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Alert, Row, Col } from "react-bootstrap";
import { Navigate, Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import classNames from "classnames";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import Spinner from "../../components/Spinner";
// components
import { VerticalForm, FormInput } from "../../components/";
import AuthLayout from "./AuthLayout";
import { useAuth } from "../../helpers/AuthContext";
import { APICore, setAuthorization } from '../../helpers/api/apiCore';
  const api = new APICore();
interface UserData {
  username: string;
  password: string;
}

/* bottom links */
const BottomLink = () => {
  const { t } = useTranslation();

  return (
    <Row className="mt-3">
      <Col className="text-center">
       
      </Col>
    </Row>
  );
};



const Login = () => {
  const { t } = useTranslation();
  const { auth, error, resetAuth,login, clearError } = useAuth();
  const [loginError, setLoginError] = useState<string | null>(null);
const [loading, setLoading] = useState<boolean>(false);
  const location = useLocation();
  const redirectUrl = location?.search?.slice(6) || "/";
  const navigate = useNavigate();

  useEffect(() => {
  if (auth) {
    navigate(redirectUrl, { replace: true });
  }
}, [auth, navigate, redirectUrl]);
  useEffect(() => {
    clearError();
  }, []);

  useEffect(() => {
    setLoginError(error);
  }, [error]);

  /*
  form validation schema
  */
  const schemaResolver = yupResolver(
    yup.object().shape({
      username: yup.string().required(t("Please enter Username")),
      password: yup.string().required(t("Please enter Password")),
    })
  );

  /*
  handle form submission
  */
  const onSubmit = async (formData: UserData) => {
    try {
      setLoginError(null);
       setLoading(true);
    
    
    try {
      const response = await api.create('/login/',  formData);
      
      if (response.data && response.data.user) {
        const userData = response.data.user;
        api.setLoggedInUser(userData);
        setAuthorization(userData.token);
        resetAuth(userData);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err: any) {
      setLoginError(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
      await login(formData.username, formData.password);
    } catch (err: any) {
      setLoginError(err.message || "Login failed");
    }
  };

  return (
    <>
      

      <AuthLayout
        helpText={t(
          "Enter your email address and password to access admin panel."
        )}
        bottomLinks={<BottomLink />}
      >
        {(loginError) && (
          <Alert variant="danger" className="my-2">
            {loginError}
          </Alert>
        )}

        <VerticalForm<UserData>
          onSubmit={onSubmit}
          resolver={schemaResolver}
          defaultValues={{ username: "", password: "" }}
        >
          <FormInput
            label={t("Username")}
            type="text"
            name="username"
            placeholder={t("Enter your Username")}
            containerClass={"mb-3"}
          />
          <FormInput
            label={t("Password")}
            type="password"
            name="password"
            placeholder={t("Enter your password")}
            containerClass={"mb-3"}
          ></FormInput>

          <div className="text-center d-grid">
            <Button variant="blue" type="submit" disabled={loading}>
              {loading ? t("Loading...") : t("Log In")}
            </Button>
          </div>
        </VerticalForm>

        
      </AuthLayout>
    </>
  );
};

export default Login;