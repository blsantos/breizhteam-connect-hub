
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAdminData } from '@/hooks/useAdminData';

// Import the tab components
import AdminDashboardTab from '@/components/admin/AdminDashboardTab';
import AdminMembersTab from '@/components/admin/AdminMembersTab';
import AdminHostsTab from '@/components/admin/AdminHostsTab';
import AdminSettingsTab from '@/components/admin/AdminSettingsTab';

const AdminPage: React.FC = () => {
  const { 
    members, 
    hosts, 
    loading, 
    updateUserRole, 
    updateMember,
    deleteMember
  } = useAdminData();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Determine active tab based on the current route
  const getActiveTab = () => {
    const path = location.pathname;
    if (path.includes('/admin/members')) return 'members';
    if (path.includes('/admin/hosts')) return 'hosts';
    if (path.includes('/admin/settings')) return 'settings';
    return 'dashboard';
  };

  // Handle tab change by navigating to appropriate route
  const handleTabChange = (value: string) => {
    switch (value) {
      case 'dashboard':
        navigate('/admin');
        break;
      case 'members':
        navigate('/admin/members');
        break;
      case 'hosts':
        navigate('/admin/hosts');
        break;
      case 'settings':
        navigate('/admin/settings');
        break;
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Administration</h1>
      
      <Tabs defaultValue={getActiveTab()} onValueChange={handleTabChange}>
        <TabsList>
          <TabsTrigger value="dashboard">Tableau de bord</TabsTrigger>
          <TabsTrigger value="members">Membres</TabsTrigger>
          <TabsTrigger value="hosts">Hôtes</TabsTrigger>
          <TabsTrigger value="settings">Paramètres</TabsTrigger>
        </TabsList>
        
        <TabsContent value="dashboard">
          <AdminDashboardTab members={members} hosts={hosts} />
        </TabsContent>
        
        <TabsContent value="members">
          <AdminMembersTab 
            members={members} 
            loading={loading} 
            onUpdateRole={updateUserRole} 
            onUpdateMember={updateMember}
            onDeleteMember={deleteMember}
          />
        </TabsContent>
        
        <TabsContent value="hosts">
          <AdminHostsTab 
            hosts={hosts} 
            loading={loading} 
            onUpdateRole={updateUserRole} 
            onUpdateMember={updateMember}
            onDeleteMember={deleteMember}
          />
        </TabsContent>
        
        <TabsContent value="settings">
          <AdminSettingsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminPage;
