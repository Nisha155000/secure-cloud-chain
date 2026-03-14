import React, { createContext, useContext, useState, useCallback } from "react";

interface User {
  id: string;
  username: string;
  role: "admin" | "user";
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const DEMO_USERS = [
  { id: "u1", username: "admin", password: "admin123", role: "admin" as const, email: "admin@securevault.io" },
  { id: "u2", username: "jdoe", password: "user123", role: "user" as const, email: "jdoe@securevault.io" },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = sessionStorage.getItem("sv_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (username: string, password: string) => {
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));
    const found = DEMO_USERS.find((u) => u.username === username && u.password === password);
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
      sessionStorage.setItem("sv_user", JSON.stringify(userData));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem("sv_user");
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
