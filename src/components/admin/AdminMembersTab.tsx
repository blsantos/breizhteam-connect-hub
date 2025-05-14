
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface MemberProps {
  member: any;
  onUpdateRole: (userId: string, newRole: string) => Promise<void>;
}

export const MemberItem: React.FC<MemberProps> = ({ member, onUpdateRole }) => (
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
    </div>
  </div>
);

interface AdminMembersTabProps {
  members: any[];
  loading: boolean;
  onUpdateRole: (userId: string, newRole: string) => Promise<void>;
}

const AdminMembersTab: React.FC<AdminMembersTabProps> = ({ members, loading, onUpdateRole }) => {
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
              <MemberItem key={member.id} member={member} onUpdateRole={onUpdateRole} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-4">
            Aucun membre trouvé
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default AdminMembersTab;
