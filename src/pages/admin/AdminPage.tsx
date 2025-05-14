
import React from 'react';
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

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Administration</h1>
      
      <Tabs defaultValue="dashboard">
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
