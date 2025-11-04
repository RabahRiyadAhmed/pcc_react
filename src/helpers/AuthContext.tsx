// helpers/AuthContext.tsx
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { APICore, setAuthorization } from './api/apiCore';

interface User {
  id: number;
  username: string;
  email: string;
  email_verified_at: string | null;
  wilaya: string;
  role: string;
  created_at: string;
  updated_at: string;
  token: string;
  lastName: string;
  firstName: string;
}

interface AuthContextType {
  // États d'authentification de base
  auth: User | null;
  loading: boolean;
  error: string | null;
  userLoggedIn: boolean;
  
  // États pour l'inscription et réinitialisation
  userSignUp: boolean;
  passwordReset: boolean;
  resetPasswordSuccess: { message: string } | null;
  
  // Fonctions d'authentification
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
  
  // Nouvelles fonctions pour l'inscription et réinitialisation
  signupUser: (fullname: string, email: string, password: string) => Promise<void>;
  forgotPassword: (username: string) => Promise<void>;
  resetAuth: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [auth, setAuth] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [userSignUp, setUserSignUp] = useState<boolean>(false);
  const [passwordReset, setPasswordReset] = useState<boolean>(false);
  const [resetPasswordSuccess, setResetPasswordSuccess] = useState<{ message: string } | null>(null);
  
  const api = new APICore();

  // Calculer userLoggedIn basé sur l'état auth
  const userLoggedIn = !!auth;

  // Vérifier l'authentification au chargement
  useEffect(() => {
    const user = api.getLoggedInUser();
    if (user) {
      setAuth(user);
    }
  }, []);

  const login = async (username: string, password: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await api.create('/login/', { username, password });
      
      if (response.data && response.data.user) {
        const userData = response.data.user;
        api.setLoggedInUser(userData);
        setAuthorization(userData.token);
        setAuth(userData);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err: any) {
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signupUser = async (fullname: string, email: string, password: string) => {
    setLoading(true);
    setError(null);
    setUserSignUp(false);
    
    try {
      // Simulation d'inscription - à adapter avec votre API
      console.log('Registration attempt:', { fullname, email, password });
      
      // Simuler un délai de réseau
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Pour l'instant, on simule une inscription réussie
      // Dans une vraie application, vous appelleriez votre API :
      // const response = await api.create('/register/', { fullname, email, password });
      
      setUserSignUp(true);
      
      // Simulation de réponse réussie
      // if (response.data && response.data.success) {
      //   setUserSignUp(true);
      // } else {
      //   throw new Error(response.data?.message || 'Registration failed');
      // }
    } catch (err: any) {
      setError(err.message || 'Registration failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const forgotPassword = async (username: string) => {
    setLoading(true);
    setError(null);
    setPasswordReset(false);
    setResetPasswordSuccess(null);
    
    try {
      // Simulation de réinitialisation - à adapter avec votre API
      console.log('Password reset attempt for:', username);
      
      // Simuler un délai de réseau
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Pour l'instant, on simule une réinitialisation réussie
      // Dans une vraie application, vous appelleriez votre API :
      // const response = await api.create('/forgot-password/', { username });
      
      setResetPasswordSuccess({ 
        message: 'Password reset instructions have been sent to your email.' 
      });
      setPasswordReset(true);
      
      // Simulation de réponse réussie
      // if (response.data && response.data.success) {
      //   setResetPasswordSuccess({ message: response.data.message });
      //   setPasswordReset(true);
      // } else {
      //   throw new Error(response.data?.message || 'Password reset failed');
      // }
    } catch (err: any) {
      setError(err.message || 'Password reset failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    api.setLoggedInUser(null);
    setAuthorization(null);
    setAuth(null);
  };

  const clearError = () => {
    setError(null);
  };

  const resetAuth = () => {
    setError(null);
    setUserSignUp(false);
    setPasswordReset(false);
    setResetPasswordSuccess(null);
  };

  const value: AuthContextType = {
    auth,
    loading,
    error,
    userLoggedIn,
    userSignUp,
    passwordReset,
    resetPasswordSuccess,
    login,
    logout,
    clearError,
    signupUser,
    forgotPassword,
    resetAuth,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};