
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MemberEditDialog from '../members/MemberEditDialog';
import MemberDeleteDialog from '../members/MemberDeleteDialog';

interface MemberProps {
  member: any;
  onUpdateRole: (userId: string, newRole: string) => Promise<void>;
  onEditMember: (member: any) => void;
  onDeleteMember: (member: any) => void;
}

export const MemberItem: React.FC<MemberProps> = ({ member, onUpdateRole, onEditMember, onDeleteMember }) => (
  <div className="flex items-center justify-between p-4 border rounded-lg mb-2">
    <div>
      <h3 className="font-medium">{member.full_name}</h3>
      <p className="text-sm text-muted-foreground">{member.company || "Aucune entreprise"}</p>
    </div>
    <div className="flex items-center gap-2">
      <Badge variant={member.status === 'active' ? "default" : "secondary"}>
        {member.status === 'active' ? 'Actif' : 'En attente'}
      </Badge>
      <Select 
        defaultValue={member.role}
        onValueChange={(value) => onUpdateRole(member.id, value)}
      >
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Rôle" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="admin">Admin</SelectItem>
          <SelectItem value="member">Membre</SelectItem>
          <SelectItem value="host">Hôte</SelectItem>
        </SelectContent>
      </Select>
      <Button variant="ghost" size="icon" onClick={() => onEditMember(member)} title="Modifier le membre">
        <Pencil className="h-4 w-4" />
      </Button>
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={() => onDeleteMember(member)} 
        title="Supprimer le membre"
        className="text-red-500 hover:text-red-700"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  </div>
);

interface AdminMembersTabProps {
  members: any[];
  loading: boolean;
  onUpdateRole: (userId: string, newRole: string) => Promise<void>;
  onUpdateMember?: (id: string, data: any) => Promise<{success: boolean, error?: any}>;
  onDeleteMember?: (id: string) => Promise<{success: boolean, error?: any}>;
}

const AdminMembersTab: React.FC<AdminMembersTabProps> = ({ 
  members, 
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
        <CardTitle>Gestion des membres</CardTitle>
        <CardDescription>
          Gérez les adhérents et leurs niveaux d'accès.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center p-4">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-breizhteam-orange"></div>
          </div>
        ) : members.length > 0 ? (
          <div className="space-y-2">
            {members.map(member => (
              <MemberItem 
                key={member.id} 
                member={member} 
                onUpdateRole={onUpdateRole}
                onEditMember={handleEditMember}
                onDeleteMember={handleDeleteMember}
              />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-4">
            Aucun membre trouvé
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

export default AdminMembersTab;
