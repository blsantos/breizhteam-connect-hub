
import React, { useState } from 'react';
import MemberCard from './MemberCard';
import { Skeleton } from '@/components/ui/skeleton';
import MemberEditDialog from './MemberEditDialog';
import MemberDeleteDialog from './MemberDeleteDialog';

interface MembersListProps {
  members: any[];
  loading: boolean;
  onUpdateMember?: (id: string, data: any) => Promise<{success: boolean, error?: any}>;
  onDeleteMember?: (id: string) => Promise<{success: boolean, error?: any}>;
  showActions?: boolean;
}

const MembersList: React.FC<MembersListProps> = ({ 
  members, 
  loading, 
  onUpdateMember, 
  onDeleteMember,
  showActions = true 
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

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="p-4 rounded-lg border shadow-sm">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-14 w-14 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (members.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Aucun membre trouvé.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {members.map((member) => (
          <MemberCard 
            key={member.id} 
            member={member} 
            onEdit={onUpdateMember ? handleEditMember : undefined}
            onDelete={onDeleteMember ? handleDeleteMember : undefined}
            showActions={showActions}
          />
        ))}
      </div>

      {editingMember && (
        <MemberEditDialog 
          member={editingMember}
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          onSave={onUpdateMember || (() => Promise.resolve({success: false}))}
        />
      )}
      
      {deletingMember && (
        <MemberDeleteDialog
          open={isDeleteDialogOpen}
          onOpenChange={setIsDeleteDialogOpen}
          onConfirm={handleConfirmDelete}
          memberName={deletingMember.full_name}
        />
      )}
    </>
  );
};

export default MembersList;
