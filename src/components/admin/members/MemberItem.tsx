
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TableCell, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Pencil, Trash2, Building, MapPin, Phone, Mail } from 'lucide-react';
import { getInitials } from '@/utils/memberUtils';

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
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default" className="bg-green-600">Actif</Badge>;
      case 'pending':
        return <Badge variant="secondary">En attente</Badge>;
      case 'inactive':
        return <Badge variant="outline">Inactif</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <Badge variant="default" className="bg-red-600">Admin</Badge>;
      case 'host':
        return <Badge variant="default" className="bg-blue-600">Hôte</Badge>;
      case 'member':
        return <Badge variant="default" className="bg-breizhteam-orange">Membre</Badge>;
      default:
        return <Badge variant="outline">{role || 'Utilisateur'}</Badge>;
    }
  };

  const isImportedMember = member.imported_only === true;

  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center space-x-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={member.profile_image_url || member.avatar_url} alt={member.full_name} />
            <AvatarFallback>{getInitials(member.full_name || 'Inconnu')}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{member.full_name || 'Sans nom'}</div>
            {member.company && (
              <div className="flex items-center text-sm text-muted-foreground">
                <Building className="h-3 w-3 mr-1" />
                {member.company}
              </div>
            )}
            {member.position && (
              <div className="text-sm text-muted-foreground">{member.position}</div>
            )}
            {isImportedMember && (
              <Badge variant="outline" className="mt-1 text-xs">Importé</Badge>
            )}
          </div>
        </div>
      </TableCell>
      
      <TableCell>
        <div className="space-y-1">
          {member.email && (
            <div className="flex items-center text-sm">
              <Mail className="h-3 w-3 mr-1 text-muted-foreground" />
              <span className="truncate max-w-[200px]">{member.email}</span>
            </div>
          )}
          {member.phone && (
            <div className="flex items-center text-sm">
              <Phone className="h-3 w-3 mr-1 text-muted-foreground" />
              {member.phone}
            </div>
          )}
          {member.city && (
            <div className="flex items-center text-sm">
              <MapPin className="h-3 w-3 mr-1 text-muted-foreground" />
              {member.city}
            </div>
          )}
        </div>
      </TableCell>
      
      <TableCell>
        <div className="space-y-1">
          {member.business_area && (
            <Badge variant="outline" className="text-xs">
              {member.business_area}
            </Badge>
          )}
          {member.professional_sphere && member.professional_sphere !== member.business_area && (
            <Badge variant="secondary" className="text-xs">
              {member.professional_sphere}
            </Badge>
          )}
        </div>
      </TableCell>
      
      <TableCell>
        <Select 
          defaultValue={member.status || 'active'}
          onValueChange={(value) => onUpdateStatus(member.id, value)}
        >
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Statut" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Actif</SelectItem>
            <SelectItem value="pending">En attente</SelectItem>
            <SelectItem value="inactive">Inactif</SelectItem>
          </SelectContent>
        </Select>
      </TableCell>
      
      <TableCell>
        {isImportedMember ? (
          getRoleBadge('member')
        ) : (
          <Select 
            defaultValue={member.role || 'member'}
            onValueChange={(value) => onUpdateRole(member.id, value)}
          >
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Rôle" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="host">Hôte</SelectItem>
              <SelectItem value="member">Membre</SelectItem>
            </SelectContent>
          </Select>
        )}
      </TableCell>
      
      <TableCell className="text-right">
        <div className="flex items-center justify-end space-x-2">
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
      </TableCell>
    </TableRow>
  );
};

export default MemberItem;
