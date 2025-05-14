
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MemberItem } from './AdminMembersTab';

interface AdminHostsTabProps {
  hosts: any[];
  loading: boolean;
  onUpdateRole: (userId: string, newRole: string) => Promise<void>;
}

const AdminHostsTab: React.FC<AdminHostsTabProps> = ({ hosts, loading, onUpdateRole }) => {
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
              <MemberItem key={host.id} member={host} onUpdateRole={onUpdateRole} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-4">
            Aucun hôte partenaire trouvé
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default AdminHostsTab;
