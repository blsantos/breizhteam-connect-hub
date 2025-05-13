
import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import MainNavigation from '@/components/navigation/MainNavigation';
import Footer from '@/components/navigation/Footer';

const MainLayout: React.FC = () => {
  useEffect(() => {
    console.log("MainLayout mounted - This should render the MainNavigation, content and Footer");
  }, []);

  return (
    <div className="flex flex-col min-h-screen w-full">
      <MainNavigation />
      <main className="flex-grow w-full">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
