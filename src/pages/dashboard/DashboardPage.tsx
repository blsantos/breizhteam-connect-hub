
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useDashboardData } from '@/hooks/useDashboardData';
import WelcomeCard from '@/components/dashboard/WelcomeCard';
import UpcomingEventsCard from '@/components/dashboard/UpcomingEventsCard';
import NotificationsCard from '@/components/dashboard/NotificationsCard';
import NewMembersCard from '@/components/dashboard/NewMembersCard';
import DashboardLoader from '@/components/dashboard/DashboardLoader';

const DashboardPage: React.FC = () => {
  const { profile } = useAuth();
  const { upcomingEvents, recentMembers, notifications, loading } = useDashboardData();

  if (loading) {
    return <DashboardLoader />;
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <WelcomeCard profile={profile} />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Upcoming Events */}
        <UpcomingEventsCard events={upcomingEvents} />
        
        {/* Notifications */}
        <NotificationsCard notifications={notifications} />
      </div>
      
      {/* Recent Members */}
      <NewMembersCard members={recentMembers} />
    </div>
  );
};

export default DashboardPage;
