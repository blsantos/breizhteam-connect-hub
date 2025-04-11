
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const AdminPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Administration</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Tableau de bord administrateur</CardTitle>
          <CardDescription>
            Gérez les membres, les événements et les paramètres de Breizhteam.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Le tableau de bord d'administration sera disponible prochainement.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminPage;
