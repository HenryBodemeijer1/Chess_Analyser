import { createContext, useContext, useEffect, useState } from "react";
import { getMe } from "../services/auth-api";
import { isTokenExpired } from "../utils/jwt";
import type { User } from "../types/User";

interface AuthContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  login: (token: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [initialized, setInitialized] = useState(false);

  const login = async (token: string) => {
    localStorage.setItem("token", token);
    const data = await getMe();
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  // Check existing token on app start
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setInitialized(true);
        return;
      }

      if (isTokenExpired(token)) {
        localStorage.removeItem("token");
        setUser(null);
        setInitialized(true);
        return;
      }

      try {
        const data = await getMe();
        setUser(data.user);
      } catch {
        localStorage.removeItem("token");
        setUser(null);   
      } finally {
        setInitialized(true);
      }
    };

    initAuth();
  }, []);

  if (!initialized) return null;

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
