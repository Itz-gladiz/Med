/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ===========================
  // ADMIN LOGIN
  // ===========================
  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return { success: false };
      }

      const userData = {
        id: data.admin.id,
        username: data.admin.username,
        email: data.admin.email,
        token: data.token,
        role: "admin", // IMPORTANT
      };

      setUser(userData);

      localStorage.setItem("user", JSON.stringify(userData));

      setLoading(false);

      return {
        success: true,
      };
    } catch (err) {
      console.error(err);

      setError("Server not reachable");
      setLoading(false);

      return {
        success: false,
      };
    }
  }, []);

  // ===========================
  // LOGOUT
  // ===========================
  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("user");
  }, []);

  // ===========================
  // PREVIEW ADMIN
  // ===========================
  const previewAsAdmin = () => {
    const admin = {
      id: 1,
      username: "Admin",
      email: "admin@hospital.com",
      token: "preview-token",
      role: "admin",
    };

    setUser(admin);

    localStorage.setItem("user", JSON.stringify(admin));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        previewAsAdmin,
        loading,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);