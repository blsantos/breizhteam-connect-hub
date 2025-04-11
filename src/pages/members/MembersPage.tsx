
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const MembersPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Annuaire des Membres</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Membres de Breizhteam</CardTitle>
          <CardDescription>
            Consultez la liste des membres du réseau et découvrez leurs profils.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            La liste des membres sera disponible prochainement.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default MembersPage;
