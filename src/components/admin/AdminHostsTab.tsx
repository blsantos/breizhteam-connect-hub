
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MemberItem } from './AdminMembersTab';
import MemberEditDialog from '../members/MemberEditDialog';
import MemberDeleteDialog from '../members/MemberDeleteDialog';

interface AdminHostsTabProps {
  hosts: any[];
  loading: boolean;
  onUpdateRole: (userId: string, newRole: string) => Promise<void>;
  onUpdateMember?: (id: string, data: any) => Promise<{success: boolean, error?: any}>;
  onDeleteMember?: (id: string) => Promise<{success: boolean, error?: any}>;
}

const AdminHostsTab: React.FC<AdminHostsTabProps> = ({ 
  hosts, 
  loading, 
  onUpdateRole,
  onUpdateMember,
  onDeleteMember
}) => {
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
    if (deletingMember && onDeleteMember) {
      await onDeleteMember(deletingMember.id);
      setIsDeleteDialogOpen(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Gestion des hôtes</CardTitle>
        <CardDescription>
          Gérez les partenaires qui accueillent les événements et leurs espaces.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center p-4">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-breizhteam-orange"></div>
          </div>
        ) : hosts.length > 0 ? (
          <div className="space-y-2">
            {hosts.map(host => (
              <MemberItem 
                key={host.id} 
                member={host} 
                onUpdateRole={onUpdateRole}
                onEditMember={handleEditMember}
                onDeleteMember={handleDeleteMember}
              />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-4">
            Aucun hôte partenaire trouvé
          </p>
        )}

        {editingMember && onUpdateMember && (
          <MemberEditDialog 
            member={editingMember}
            open={isEditDialogOpen}
            onOpenChange={setIsEditDialogOpen}
            onSave={onUpdateMember}
          />
        )}
        
        {deletingMember && onDeleteMember && (
          <MemberDeleteDialog
            open={isDeleteDialogOpen}
            onOpenChange={setIsDeleteDialogOpen}
            onConfirm={handleConfirmDelete}
            memberName={deletingMember.full_name}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default AdminHostsTab;
