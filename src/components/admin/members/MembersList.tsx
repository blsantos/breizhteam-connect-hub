
import React from 'react';
import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components/ui/table';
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
      <div className="flex justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-breizhteam-orange"></div>
      </div>
    );
  }

  if (members.length === 0) {
    return (
      <div className="text-center p-8">
        <p className="text-muted-foreground">Aucun membre trouvé</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Membre</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Activité</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead>Rôle</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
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
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default MembersList;
