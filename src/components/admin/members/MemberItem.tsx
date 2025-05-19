
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Pencil, Trash2 } from 'lucide-react';

interface MemberItemProps {
  member: any;
  onUpdateRole: (userId: string, newRole: string) => Promise<void>;
  onUpdateStatus: (userId: string, newStatus: string) => Promise<void>;
  onEdit: (member: any) => void;
  onDelete: (member: any) => void;
}

const MemberItem: React.FC<MemberItemProps> = ({
  member,
  onUpdateRole,
  onUpdateStatus,
  onEdit,
  onDelete
}) => {
  return (
    <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
      <div>
        <h3 className="font-medium">{member.full_name || 'Sans nom'}</h3>
        <p className="text-sm text-muted-foreground">{member.company || "Aucune entreprise"}</p>
      </div>
      <div className="flex items-center gap-2">
        <Select 
          defaultValue={member.status}
          onValueChange={(value) => onUpdateStatus(member.id, value)}
        >
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Statut" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">En attente</SelectItem>
            <SelectItem value="active">Actif</SelectItem>
            <SelectItem value="inactive">Inactif</SelectItem>
          </SelectContent>
        </Select>
        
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
        
        <Badge variant={member.status === 'active' ? "default" : "secondary"}>
          {member.status === 'active' ? 'Actif' : member.status === 'pending' ? 'En attente' : 'Inactif'}
        </Badge>

        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => onEdit(member)} 
          title="Modifier le membre"
        >
          <Pencil className="h-4 w-4" />
        </Button>
        
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => onDelete(member)} 
          title="Supprimer le membre"
          className="text-red-500 hover:text-red-700"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default MemberItem;
