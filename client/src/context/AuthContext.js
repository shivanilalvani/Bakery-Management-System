import React, { createContext, useState, useEffect } from 'react';
import { getToken, getUserRole, setToken } from '../utils/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setTokenState] = useState(getToken());
  const [role, setRole] = useState(getUserRole());

  useEffect(() => {
    setTokenState(getToken());
    setRole(getUserRole());
  }, []);

  const login = (newToken) => {
    setToken(newToken);
    setTokenState(newToken);
    setRole(getUserRole());
  };

  const logout = () => {
    setToken(null);
    setTokenState(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
