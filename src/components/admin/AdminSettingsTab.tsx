
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings } from 'lucide-react';

const AdminSettingsTab: React.FC = () => {
  return (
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
  );
};

export default AdminSettingsTab;
