
import React from 'react';
import MemberItem from './MemberItem';

interface MembersListProps {
  members: any[];
  loading: boolean;
  onUpdateRole: (userId: string, newRole: string) => Promise<void>;
  onUpdateStatus: (userId: string, newStatus: string) => Promise<void>;
  onEdit: (member: any) => void;
  onDelete: (member: any) => void;
}

const MembersList: React.FC<MembersListProps> = ({
  members,
  loading,
  onUpdateRole,
  onUpdateStatus,
  onEdit,
  onDelete
}) => {
  if (loading) {
    return (
      <div className="flex justify-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-breizhteam-orange"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {members.map((member) => (
        <MemberItem
          key={member.id}
          member={member}
          onUpdateRole={onUpdateRole}
          onUpdateStatus={onUpdateStatus}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
      
      {members.length === 0 && (
        <div className="text-center p-4 text-muted-foreground">
          Aucun membre trouvé
        </div>
      )}
    </div>
  );
};

export default MembersList;
