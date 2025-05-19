
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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
    deleteMember
  } = useAdminMembersData();
  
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
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Gestion des membres</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Liste des membres</CardTitle>
          <CardDescription>Gérez les membres et leurs niveaux d'accès</CardDescription>
        </CardHeader>
        <CardContent>
          <MembersList
            members={members}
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
