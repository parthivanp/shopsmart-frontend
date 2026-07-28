import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    const token = localStorage.getItem("shopsmart-token");

    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const { data } = await api.get("/auth/profile");

      setCurrentUser(data.user);
    } catch {
      localStorage.removeItem("shopsmart-token");
      setCurrentUser(null);
    } finally {
      setLoading(false);
    }
  };

  // Load logged in user on app start
  useEffect(() => {
    Promise.resolve().then(() => {
      void fetchProfile();
    });
  }, []);

  // Register
  const signup = async (userData) => {
    try {
      const { data } = await api.post("/auth/register", userData);

      localStorage.setItem("shopsmart-token", data.token);
      setCurrentUser(data.user);

      return {
        success: true,
        message: data.message,
        user: data.user,
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Registration failed",
      };
    }
  };

  // Login
  const login = async (credentials) => {
    try {
      const { data } = await api.post("/auth/login", credentials);

      localStorage.setItem("shopsmart-token", data.token);

      setCurrentUser(data.user);

      return {
        success: true,
        user: data.user,
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Login failed",
      };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("shopsmart-token");
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loading,
        signup,
        login,
        logout,
        fetchProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
