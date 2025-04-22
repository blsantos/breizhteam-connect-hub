
import React from 'react';
import { Navigate, Outlet, Link } from 'react-router-dom';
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
    <div className="min-h-screen bg-white flex flex-col px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="flex justify-center mb-8">
          <Logo size="large" />
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 sm:p-8">
          <Outlet />
        </div>
        
        <div className="mt-6 text-center">
          <Link to="/" className="text-breizhteam-orange hover:underline text-sm">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
