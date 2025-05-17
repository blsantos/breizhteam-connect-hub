
import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAdminData } from '@/hooks/useAdminData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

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
    deleteMember,
    fetchUsers
  } = useAdminData();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Fetch users when component mounts
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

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
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Administration</h1>
        <button 
          onClick={fetchUsers} 
          className="px-3 py-2 text-sm rounded-md bg-breizhteam-orange text-white hover:bg-opacity-90"
        >
          Actualiser les données
        </button>
      </div>
      
      <Tabs defaultValue={getActiveTab()} onValueChange={handleTabChange} value={getActiveTab()}>
        <TabsList className="mb-4">
          <TabsTrigger value="dashboard">Tableau de bord</TabsTrigger>
          <TabsTrigger value="members">Membres ({members.length})</TabsTrigger>
          <TabsTrigger value="hosts">Hôtes ({hosts.length})</TabsTrigger>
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
