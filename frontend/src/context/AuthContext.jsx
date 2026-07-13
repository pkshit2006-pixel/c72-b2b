/* eslint-disable react-refresh/only-export-components, no-unused-vars */
import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  // 1. Session Persistence (On Mount)
  useEffect(() => {
    const fetchMe = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await api.get("/auth/me");
        const user = res.data.data || res.data.user; // Depends on exact backend wrapper
        setCurrentUser(user);
        setIsAuthenticated(true);
        setIsAdmin(user.role === "admin");
      } catch (err) {
        // Token invalid or expired
        clearSession();
      } finally {
        setLoading(false);
      }
    };

    fetchMe();
  }, [token]);

  // Listen for 401 Unauthorized globally from Axios
  useEffect(() => {
    const handleUnauthorized = () => {
      clearSession();
    };

    window.addEventListener("auth:unauthorized", handleUnauthorized);
    return () => {
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
    };
  }, []);

  // 2. Login
  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    const { token: newToken, user } = res.data; // assuming data.token exists directly or data.data.token
    
    // Support varying API response wrappers ({success, token, user} vs {success, data: {token, user}})
    const finalToken = newToken || res.data.data?.token;
    const finalUser = user || res.data.data?.user;

    localStorage.setItem("token", finalToken);
    setToken(finalToken);
    setCurrentUser(finalUser);
    setIsAuthenticated(true);
    setIsAdmin(finalUser.role === "admin");

    return finalUser; // Return for navigation in component
  };

  // 3. Signup
  const signup = async (userData) => {
    const res = await api.post("/auth/signup", userData);
    return res.data;
  };

  // 4. Logout
  const logout = async () => {
    try {
      if (token) {
        await api.post("/auth/logout");
      }
    } catch (err) {
      console.error("Logout failed on server, clearing locally.");
    } finally {
      clearSession();
    }
  };

  // Utility to wipe local storage cleanly
  const clearSession = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user"); // Remove duplicate stale data just in case
    setToken(null);
    setCurrentUser(null);
    setIsAuthenticated(false);
    setIsAdmin(false);
  };

  const value = {
    currentUser,
    token,
    isAuthenticated,
    isAdmin,
    loading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
