import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../auth/Login';
import Register from '../auth/Register';
import NotFound from '../pages/NotFound';
import { AuthProvider } from '../context/AuthContext';
import ProtectedRoute from '../auth/ProtectedRoute';

import UserDashboard from '../dashboards/user/UserDashboard';
import AdminDashboard from '../dashboards/admin/AdminDashboard';
import CompanyDashboard from '../dashboards/company/CompanyDashboard';

export default function AppRoutes(){
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />

          <Route path="/user" element={<ProtectedRoute><UserDashboard/></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard/></ProtectedRoute>} />
          <Route path="/company" element={<ProtectedRoute role="company"><CompanyDashboard/></ProtectedRoute>} />

          <Route path="*" element={<NotFound/>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
