// helpers/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { setAuthorization } from "./api/apiCore";

interface User {
  id?: number;
  username?: string;
  email?: string;
  token: string;
  [k: string]: any;
}

interface AuthContextType {
  auth: User | null;
  isLoading: boolean;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};

const AUTH_SESSION_KEY = "pcc_user";
const AUTH_BOOT_KEY = "pcc_user_bootstrap"; // bootstrap temporaire pour nouveaux onglets
const BOOT_TTL_MS = 1000 * 10; // 10s suffisent pour l’ouverture d’un nouvel onglet

export const AuthProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [auth, setAuth] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // BroadcastChannel (si dispo)
  const channel = typeof window !== "undefined" && "BroadcastChannel" in window
    ? new BroadcastChannel("auth_channel")
    : null;

  // Déplace le bootstrap localStorage -> sessionStorage si valide
  const tryBootstrap = (): User | null => {
    try {
      const raw = localStorage.getItem(AUTH_BOOT_KEY);
      if (!raw) return null;
      const { user, exp } = JSON.parse(raw);
      if (!user || !exp || Date.now() > exp) {
        localStorage.removeItem(AUTH_BOOT_KEY);
        return null;
      }
      // déplacer vers sessionStorage puis supprimer le bootstrap
      sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
      localStorage.removeItem(AUTH_BOOT_KEY);
      return user as User;
    } catch {
      localStorage.removeItem(AUTH_BOOT_KEY);
      return null;
    }
  };

  const loadUser = () => {
    const saved = sessionStorage.getItem(AUTH_SESSION_KEY);
    if (saved) {
      try {
        const user = JSON.parse(saved) as User;
        setAuth(user);
        setAuthorization(user.token);
        return;
      } catch {
        sessionStorage.removeItem(AUTH_SESSION_KEY);
      }
    }
    // pas en session -> tenter bootstrap
    const bootUser = tryBootstrap();
    if (bootUser) {
      setAuth(bootUser);
      setAuthorization(bootUser.token);
    }
  };

  useEffect(() => {
    loadUser();
    setIsLoading(false);

    // Handshake via BroadcastChannel
    if (channel) {
      channel.onmessage = (e) => {
        const { type, user } = e.data || {};
        if (type === "auth:request") {
          // un autre onglet demande l'état
          if (auth?.token) {
            channel.postMessage({ type: "auth:state", user: auth });
          }
        }
        if (type === "auth:state" && !auth?.token && user?.token) {
          // on reçoit l'état d’un autre onglet
          sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
          setAuth(user);
          setAuthorization(user.token);
        }
        if (type === "auth:login" && user?.token) {
          sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
          setAuth(user);
          setAuthorization(user.token);
        }
        if (type === "auth:logout") {
          sessionStorage.removeItem(AUTH_SESSION_KEY);
          setAuth(null);
          setAuthorization(null);
        }
      };

      // À l’ouverture, demander l’état aux autres onglets (au cas où bootstrap est absent)
      channel.postMessage({ type: "auth:request" });
    }

    return () => {
      channel?.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = (user: User) => {
    // 1) session courante
    sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
    setAuth(user);
    setAuthorization(user.token);

    // 2) bootstrap ultra court pour nouveaux onglets ouverts juste après
    localStorage.setItem(
      AUTH_BOOT_KEY,
      JSON.stringify({ user, exp: Date.now() + BOOT_TTL_MS })
    );

    // 3) notifier autres onglets
    channel?.postMessage({ type: "auth:login", user });
    // cleanup du bootstrap après un petit délai (pas obligatoire mais propre)
    setTimeout(() => {
      if (localStorage.getItem(AUTH_BOOT_KEY)) {
        localStorage.removeItem(AUTH_BOOT_KEY);
      }
    }, BOOT_TTL_MS + 200);
  };

  const logout = () => {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    localStorage.removeItem(AUTH_BOOT_KEY);
    setAuth(null);
    setAuthorization(null);
    channel?.postMessage({ type: "auth:logout" });
  };

  return (
    <AuthContext.Provider value={{ auth, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
