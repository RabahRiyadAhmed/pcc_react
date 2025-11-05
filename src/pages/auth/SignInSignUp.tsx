import React, { useState, useEffect } from "react";
import { Row, Col, Button, Alert } from "react-bootstrap";
import { Navigate, Link } from "react-router-dom";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";

// Context
import { useAuth } from "../../helpers/AuthContext";

// components
import { VerticalForm, FormInput } from "../../components/";
import AuthLayout from "./AuthLayout";
import { APICore } from '../../helpers/api/apiCore';

interface UserData {
  username: string;
  loginpassword: string;
  password: string;
  fullname: string;
  email: string;
}

const SignInSignUp = () => {
  const { t } = useTranslation();
  const { auth, login } = useAuth();
  const [loginLoading, setLoginLoading] = useState<boolean>(false);
  const [registerLoading, setRegisterLoading] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [registerError, setRegisterError] = useState<string | null>(null);
  const [registered, setRegistered] = useState<boolean>(false);
  
  const api = new APICore();

  /*
    form validation schema
    */
  const loginSchema = yupResolver(
    yup.object().shape({
      username: yup.string().required(t("Please enter Username")),
      loginpassword: yup.string().required(t("Please enter Password")),
    })
  );

  const signUpSchema = yupResolver(
    yup.object().shape({
      password: yup.string().required(t("Please enter Password")),
      fullname: yup.string().required(t("Please enter Fullname")),
      email: yup
        .string()
        .required("Please enter Email")
        .email("Please enter valid Email"),
    })
  );

  /*
    handle form submission for login
    */
  const onSubmit = async (formData: UserData) => {
    setLoginLoading(true);
    setLoginError(null);
    
    try {
      const response = await api.create('/login/', {
        username: formData.username,
        password: formData.loginpassword
      });
      
      if (response.data && response.data.user) {
        const userData = response.data.user;
        login(userData);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err: any) {
      setLoginError(err.message || 'Login failed');
    } finally {
      setLoginLoading(false);
    }
  };

  /*
    handle form submission for registration
    */
  const onSignUp = async (formData: UserData) => {
    setRegisterLoading(true);
    setRegisterError(null);

    try {
      const response = await api.create('/register/', {
        fullname: formData.fullname,
        email: formData.email,
        password: formData.password
      });
      
      if (response.data && response.data.success) {
        setRegistered(true);
      } else {
        throw new Error(response.data?.message || 'Registration failed');
      }
    } catch (err: any) {
      setRegisterError(err.message || 'Registration failed');
    } finally {
      setRegisterLoading(false);
    }
  };

  return (
    <>
      {auth && <Navigate to="/" replace />}
      {registered && <Navigate to={"/auth/confirm"} replace />}

      <AuthLayout isCombineForm={true}>
        <Row>
          <Col lg={6}>
            <div className="p-sm-3">
              <h4 className="mt-0">{t("Sign In")}</h4>
              <p className="text-muted mb-4">
                {t("Enter your email address and password to access account.")}
              </p>
              {loginError && (
                <Alert variant="danger" className="my-2">
                  {loginError}
                </Alert>
              )}
              <VerticalForm<UserData>
                onSubmit={onSubmit}
                resolver={loginSchema}
                defaultValues={{ username: "test", loginpassword: "test" }}
              >
                <FormInput
                  label="Username"
                  type="text"
                  name="username"
                  placeholder="Enter your Username"
                  containerClass={"mb-3"}
                />
                <FormInput
                  label="Password"
                  type="password"
                  name="loginpassword"
                  placeholder="Enter your password"
                  containerClass={"mb-3"}
                >
                  <Link
                    to="/auth/forget-password"
                    className="text-muted float-end"
                  >
                    <small>{t("Forgot your password?")}</small>
                  </Link>
                </FormInput>

                <div className="mb-3">
                  <Button
                    variant="primary"
                    type="submit"
                    className="btn btn-primary btn-sm float-sm-end"
                    disabled={loginLoading}
                  >
                    {loginLoading ? t("Logging in...") : t("Log In")}
                  </Button>
                  <FormInput
                    label="Remember me"
                    type="checkbox"
                    name="checkbox"
                    containerClass={"pt-1"}
                  />
                </div>
              </VerticalForm>
            </div>
          </Col>

          <Col lg={6}>
            <div className="p-sm-3">
              <h4 className="mt-0">{t("Free Sign Up")}</h4>
              <p className="text-muted mb-4">
                {t(
                  "Don't have an account? Create your account, it takes less than a minute"
                )}
              </p>

              {registerError && (
                <Alert variant="danger" className="my-2">
                  {registerError}
                </Alert>
              )}

              <VerticalForm
                onSubmit={onSignUp}
                resolver={signUpSchema}
                defaultValues={{}}
              >
                <FormInput
                  label={t("Full Name")}
                  type="text"
                  name="fullname"
                  placeholder={t("Enter your name")}
                  containerClass={"mb-3"}
                />
                <FormInput
                  label={t("Email address")}
                  type="email"
                  name="email"
                  placeholder={t("Enter your email")}
                  containerClass={"mb-3"}
                />
                <FormInput
                  label={t("Password")}
                  type="password"
                  name="password"
                  placeholder={t("Enter your password")}
                  containerClass={"mb-3"}
                />

                <div className="mb-0">
                  <Button
                    variant="success"
                    type="submit"
                    className="btn btn-success btn-sm float-sm-end"
                    disabled={registerLoading}
                  >
                    {registerLoading ? t("Registering...") : t("Sign Up")}
                  </Button>
                  <FormInput
                    label={t("I accept Terms and Conditions")}
                    type="checkbox"
                    name="checkboxsignup"
                    containerClass={"pt-1"}
                  />
                </div>
              </VerticalForm>
            </div>
          </Col>
        </Row>
      </AuthLayout>
    </>
  );
};

export default SignInSignUp;