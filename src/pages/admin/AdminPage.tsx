
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Users, Building2, Settings } from 'lucide-react';

const AdminPage: React.FC = () => {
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
                    <div className="text-2xl font-bold">...</div>
                    <p className="text-xs text-muted-foreground">
                      +20% depuis le mois dernier
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Hôtes Partenaires</CardTitle>
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">...</div>
                    <p className="text-xs text-muted-foreground">
                      8 lieux disponibles
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Événements</CardTitle>
                    <User className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">...</div>
                    <p className="text-xs text-muted-foreground">
                      2 événements à venir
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
              <p className="text-muted-foreground">
                Cette fonctionnalité permettra la gestion complète des membres, l'approbation des inscriptions et la modification des niveaux d'accès.
              </p>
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
              <p className="text-muted-foreground">
                Cette fonctionnalité permettra la gestion des lieux de rencontre, des restaurants et des bars partenaires.
              </p>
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
