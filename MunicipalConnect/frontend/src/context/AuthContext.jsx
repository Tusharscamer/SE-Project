import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios
        .get("/api/auth/me", { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => setUser(res.data))
        .catch(() => localStorage.removeItem("token"))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = (userObj) => {
    setUser(userObj);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  // expose setAuthUser so pages/components can set user after registration/login
  const setAuthUser = (u) => setUser(u);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, setAuthUser }}>
      {children}
    </AuthContext.Provider>
  );
}
