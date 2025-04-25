
import React from 'react';
import { Navigate, Outlet, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Logo from '@/components/shared/Logo';
import { Loader2 } from 'lucide-react';

const AuthLayout: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="flex flex-col items-center">
          <Loader2 className="h-8 w-8 animate-spin text-breizhteam-orange mb-2" />
          <p className="text-sm text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (user) {
    // Redirect authenticated users to dashboard
    console.log("User authenticated, redirecting to dashboard");
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="flex justify-center mb-8">
          <Logo size="large" />
        </div>
        
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 sm:p-8">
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
