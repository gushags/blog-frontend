// AuthContext.jsx

import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [authToken, setAuthToken] = useState(() => {
    // Initialize from localStorage if it exists
    return localStorage.getItem('token') || null;
  });

  const login = (token) => {
    localStorage.setItem('token', token);
    setAuthToken(token);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setAuthToken(null);
  };

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken && !authToken) setAuthToken(savedToken);
  }, [authToken]);

  return (
    <AuthContext.Provider value={{ authToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
