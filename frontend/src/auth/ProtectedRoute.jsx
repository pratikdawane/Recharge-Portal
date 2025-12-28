import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function ProtectedRoute({ children, role }) {
  const { auth, initialized } = useContext(AuthContext);
  // wait for auth to initialize (rehydrate from localStorage) before redirecting
  if (!initialized) return null;
  if (!auth || !auth.user) return <Navigate to="/login" replace />;
  if (role && auth.user.role !== role) return <Navigate to="/" replace />;
  return children;
}
