
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Pencil, Trash2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MemberEditDialog from '../members/MemberEditDialog';
import MemberDeleteDialog from '../members/MemberDeleteDialog';

interface MemberProps {
  member: any;
  onUpdateRole: (userId: string, newRole: string) => Promise<void>;
  onEditMember: (member: any) => void;
  onDeleteMember: (member: any) => void;
}

export const MemberItem: React.FC<MemberProps> = ({ member, onUpdateRole, onEditMember, onDeleteMember }) => {
  // Determine if this is an imported member (without auth account)
  const isImportedMember = member.imported_only === true;

  return (
    <div className="flex items-center justify-between p-4 border rounded-lg mb-2">
      <div>
        <h3 className="font-medium">{member.full_name || "Sans nom"}</h3>
        <div className="text-sm text-muted-foreground">
          {member.company || "Aucune entreprise"}
          {member.email && <div>{member.email}</div>}
          {isImportedMember && (
            <Badge variant="outline" className="ml-2">
              Membre importé
            </Badge>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant={member.status === 'active' ? "default" : "secondary"}>
          {member.status === 'active' ? 'Actif' : member.status === 'pending' ? 'En attente' : 'Inactif'}
        </Badge>
        
        {isImportedMember ? (
          <Select 
            defaultValue={member.status === 'active' ? 'active' : 'inactive'} 
            onValueChange={(value) => onUpdateRole(member.id, value)}
          >
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Statut" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Actif</SelectItem>
              <SelectItem value="inactive">Inactif</SelectItem>
            </SelectContent>
          </Select>
        ) : (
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
        )}
        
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
};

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
  const [searchTerm, setSearchTerm] = useState('');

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

  // Filter members based on search term
  const filteredMembers = members.filter(member => 
    member.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Gestion des membres</CardTitle>
        <CardDescription>
          Gérez les adhérents et leurs niveaux d'accès. {members.length} membres au total.
        </CardDescription>
        <div className="mt-2">
          <input
            type="text"
            placeholder="Rechercher un membre..."
            className="w-full px-3 py-2 border rounded-md"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center p-4">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-breizhteam-orange"></div>
          </div>
        ) : filteredMembers.length > 0 ? (
          <div className="space-y-2">
            {filteredMembers.map(member => (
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
            {searchTerm ? "Aucun membre ne correspond à votre recherche" : "Aucun membre trouvé"}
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
            memberName={deletingMember.full_name || "ce membre"}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default AdminMembersTab;
