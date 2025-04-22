
import React, { useEffect } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { toast } from 'sonner';
import { useIsMobile } from '@/hooks/use-mobile';

const DashboardLayout: React.FC = () => {
  const { user, profile, loading } = useAuth();
  const location = useLocation();
  const isMobile = useIsMobile();

  useEffect(() => {
    console.log('Dashboard Layout - User:', user);
    console.log('Dashboard Layout - Profile:', profile);
    
    if (!loading && !user) {
      toast.error('Utilisateur non connecté');
    }
    
    if (profile && profile.role !== 'admin') {
      toast.warning('Vous n\'avez pas les droits administrateur');
    }
  }, [user, profile, loading]);

  // Redirect to login if not authenticated
  if (!loading && !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-breizhteam-orange"></div>
      </div>
    );
  }

  // Redirect to pending approval page if user registration is pending
  if (profile?.status === 'pending') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <div className="max-w-md w-full bg-white shadow-md rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Compte en attente d'approbation</h2>
          <p className="text-gray-600 mb-6">
            Votre inscription est en cours de validation par notre équipe. Vous recevrez un email dès que votre compte sera approuvé.
          </p>
          <button
            onClick={() => {
              const { signOut } = useAuth();
              signOut();
            }}
            className="w-full bg-breizhteam-orange text-white py-2 px-4 rounded-md hover:bg-opacity-90 transition-all"
          >
            Se déconnecter
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row w-full">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col w-full">
        <DashboardHeader />
        <main className="flex-1 p-4 md:p-6 bg-gray-50 overflow-auto">
          <div className="lg:hidden mb-4">
            <SidebarTrigger />
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
