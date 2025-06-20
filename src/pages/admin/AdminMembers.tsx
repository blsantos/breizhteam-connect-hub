
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import MembersList from '@/components/admin/members/MembersList';
import MemberEditDialog from '@/components/members/MemberEditDialog';
import MemberDeleteDialog from '@/components/members/MemberDeleteDialog';
import { useAdminMembersData } from '@/hooks/useAdminMembersData';

const AdminMembers: React.FC = () => {
  const { 
    members,
    loading,
    updateMemberRole,
    updateMemberStatus,
    updateMember,
    deleteMember,
    fetchMembers
  } = useAdminMembersData();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [editingMember, setEditingMember] = useState<any | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [deletingMember, setDeletingMember] = useState<any | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const handleEditMember = (member: any) => {
    setEditingMember(member);
    setIsEditDialogOpen(true);
  };

  const handleDeleteMember = (member: any) => {
    setDeletingMember(member);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (deletingMember) {
      await deleteMember(deletingMember.id);
      setIsDeleteDialogOpen(false);
      setDeletingMember(null);
    }
  };

  const handleRefresh = () => {
    fetchMembers();
  };

  // Filter members based on search term
  const filteredMembers = members.filter(member => 
    member.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.business_area?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.city?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Gestion des membres</h1>
        <Button onClick={handleRefresh} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Actualiser
        </Button>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Liste des membres ({filteredMembers.length})</CardTitle>
          <CardDescription>
            Gérez les membres, leurs rôles et leurs niveaux d'accès
          </CardDescription>
          
          <div className="flex items-center space-x-2">
            <Input
              type="text"
              placeholder="Rechercher un membre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>
        </CardHeader>
        
        <CardContent>
          <MembersList
            members={filteredMembers}
            loading={loading}
            onUpdateRole={updateMemberRole}
            onUpdateStatus={updateMemberStatus}
            onEdit={handleEditMember}
            onDelete={handleDeleteMember}
          />
        </CardContent>
      </Card>

      {editingMember && (
        <MemberEditDialog 
          member={editingMember}
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          onSave={updateMember}
        />
      )}
      
      {deletingMember && (
        <MemberDeleteDialog
          open={isDeleteDialogOpen}
          onOpenChange={setIsDeleteDialogOpen}
          onConfirm={handleConfirmDelete}
          memberName={deletingMember.full_name || "ce membre"}
        />
      )}
    </div>
  );
};

export default AdminMembers;
