
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Logo from '@/components/shared/Logo';

const AuthLayout: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-breizhteam-orange"></div>
      </div>
    );
  }

  if (user) {
    // Redirect authenticated users to dashboard
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-xs mb-6 flex justify-center">
        <Logo size="large" />
      </div>
      <div className="w-full max-w-md bg-white shadow-md rounded-lg p-6 sm:p-8">
        <Outlet />
      </div>
      <div className="mt-4 text-center text-sm text-gray-500">
        <a href="/" className="text-breizhteam-orange hover:underline">
          Retour à l'accueil
        </a>
      </div>
    </div>
  );
};

export default AuthLayout;
