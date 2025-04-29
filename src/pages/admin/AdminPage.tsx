
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Users, Building2, Settings, Shield } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const AdminPage: React.FC = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [hosts, setHosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      
      // Fetch members (profiles with member/user role)
      const { data: membersData, error: membersError } = await supabase
        .from('profiles')
        .select('*')
        .or('role.eq.user,role.eq.member');
      
      if (membersError) throw membersError;
      
      // Fetch hosts (profiles with host role)
      const { data: hostsData, error: hostsError } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'host');
      
      if (hostsError) throw hostsError;
      
      setMembers(membersData || []);
      setHosts(hostsData || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de charger les utilisateurs"
      });
    } finally {
      setLoading(false);
    }
  };

  const updateUserRole = async (userId: string, newRole: string) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ role: newRole })
        .eq('id', userId);
      
      if (error) throw error;
      
      toast({
        title: "Rôle mis à jour",
        description: "Le rôle de l'utilisateur a été mis à jour avec succès"
      });
      
      // Refresh the lists
      fetchUsers();
    } catch (error) {
      console.error('Error updating role:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de mettre à jour le rôle"
      });
    }
  };

  const MemberItem = ({ member }: { member: any }) => (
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
          onValueChange={(value) => updateUserRole(member.id, value)}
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

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Administration</h1>
      
      <Tabs defaultValue="dashboard">
        <TabsList>
          <TabsTrigger value="dashboard">Tableau de bord</TabsTrigger>
          <TabsTrigger value="members">Membres</TabsTrigger>
          <TabsTrigger value="hosts">Hôtes</TabsTrigger>
          <TabsTrigger value="settings">Paramètres</TabsTrigger>
        </TabsList>
        
        <TabsContent value="dashboard">
          <Card>
            <CardHeader>
              <CardTitle>Tableau de bord administrateur</CardTitle>
              <CardDescription>
                Gérez les membres, les événements et les paramètres de Breizhteam.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Membres</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{members.length}</div>
                    <p className="text-xs text-muted-foreground">
                      Membres de l'association
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Hôtes Partenaires</CardTitle>
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{hosts.length}</div>
                    <p className="text-xs text-muted-foreground">
                      Lieux partenaires
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Statuts</CardTitle>
                    <Shield className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">3</div>
                    <p className="text-xs text-muted-foreground">
                      Types d'accès
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="members">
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
                    <MemberItem key={member.id} member={member} />
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-4">
                  Aucun membre trouvé
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="hosts">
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
                    <MemberItem key={host.id} member={host} />
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-4">
                  Aucun hôte partenaire trouvé
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Paramètres d'accès</CardTitle>
              <CardDescription>
                Configurez les niveaux d'accès et les permissions pour chaque type d'utilisateur.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-medium flex items-center">
                    <Settings className="h-4 w-4 mr-2" />
                    Niveaux d'accès
                  </h3>
                  
                  <div className="mt-4 space-y-4">
                    <div className="bg-white p-4 rounded-lg border">
                      <h4 className="font-medium text-breizhteam-orange">1. Admin (Staff de Breizhteam)</h4>
                      <p className="text-sm text-muted-foreground mt-2">
                        Gestion complète : événements, membres, hôtes, lieux de rencontre, et paramètres du système.
                      </p>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg border">
                      <h4 className="font-medium text-breizhteam-orange">2. Membres</h4>
                      <p className="text-sm text-muted-foreground mt-2">
                        Consultation et modification de leur profil, recherche dans la base de membres, informations sur les événements, paiement des cotisations, confirmation de présence.
                      </p>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg border">
                      <h4 className="font-medium text-breizhteam-orange">3. Hôtes</h4>
                      <p className="text-sm text-muted-foreground mt-2">
                        Mêmes droits que les membres + gestion des lieux d'accueil, information sur la fréquentation des événements, publication des "menus" et offres spéciales.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminPage;
