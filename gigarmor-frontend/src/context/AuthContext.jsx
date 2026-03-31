import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user] = useState({ name: "Rajan Singh", riderId: "GIG-2024-04821", trust: 87 });
  const value = useMemo(() => ({ user, isAuthenticated: true }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
