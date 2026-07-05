import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Role = "user" | "admin";
export type User = { id: string; name: string; email: string; role: Role };

type AuthState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, remember?: boolean) => Promise<User>;
  signup: (name: string, email: string, password: string) => Promise<User>;
  logout: () => void;
};

const AuthCtx = createContext<AuthState | null>(null);
const KEY = "aro.auth";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setUser(parsed.user);
        setToken(parsed.token);
      }
    } catch { /* ignore */ }
  }, []);

  const persist = (u: User, t: string, remember: boolean) => {
    const payload = JSON.stringify({ user: u, token: t });
    (remember ? localStorage : sessionStorage).setItem(KEY, payload);
    setUser(u);
    setToken(t);
  };

  const login = async (email: string, _password: string, remember = true) => {
    await new Promise((r) => setTimeout(r, 400));
    const isAdmin = email.startsWith("admin@");
    const u: User = {
      id: crypto.randomUUID(),
      name: email.split("@")[0].replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      role: isAdmin ? "admin" : "user",
    };
    persist(u, crypto.randomUUID(), remember);
    return u;
  };

  const signup = async (name: string, email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 400));
    const u: User = { id: crypto.randomUUID(), name, email, role: "user" };
    persist(u, crypto.randomUUID(), true);
    return u;
  };

  const logout = () => {
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
    setUser(null);
    setToken(null);
  };

  return (
    <AuthCtx.Provider value={{ user, token, isAuthenticated: !!user, login, signup, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
