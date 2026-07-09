import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const userJson = localStorage.getItem('user');
  let user = null;
  
  if (userJson) {
    try {
      user = JSON.parse(userJson);
    } catch (e) {
      // Ignorar error
    }
  }

  // Verificar si hay sesión y si el usuario es administrador
  const isAdmin = user && user.isAdmin;

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
