import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export function AuthProvider({ children }){
  const [auth, setAuth] = useState({ user: null });
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem('user')) || null;
      setAuth({ user });
    } catch (err) {
      setAuth({ user: null });
    } finally {
      setInitialized(true);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    setAuth({ user: null });
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ 
      auth, 
      setAuth, 
      initialized,
      user: auth.user,
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
}
