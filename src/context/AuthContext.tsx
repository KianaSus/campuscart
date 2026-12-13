import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { DemoSession, User } from "../types";
import * as authService from "../services/authService";

interface AuthContextValue {
  session: DemoSession | null;
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (
    email: string,
    password: string
  ) => { ok: true; session: DemoSession } | { ok: false; error: string };
  register: (
    name: string,
    email: string,
    password: string
  ) => { ok: true; session: DemoSession } | { ok: false; error: string };
  logout: () => void;
  clearSessionState: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<DemoSession | null>(() =>
    authService.getSession()
  );

  const login = useCallback((email: string, password: string) => {
    const result = authService.login(email, password);
    if (result.ok) {
      setSession(result.session);
    }
    return result;
  }, []);

  const register = useCallback(
    (name: string, email: string, password: string) => {
      const result = authService.register(name, email, password);
      if (result.ok) {
        setSession(result.session);
      }
      return result;
    },
    []
  );

  const logout = useCallback(() => {
    authService.logout();
    setSession(null);
  }, []);

  const clearSessionState = useCallback(() => {
    setSession(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      isAuthenticated: Boolean(session?.user),
      isAdmin: session?.user.role === "admin",
      login,
      register,
      logout,
      clearSessionState,
    }),
    [session, login, register, logout, clearSessionState]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
