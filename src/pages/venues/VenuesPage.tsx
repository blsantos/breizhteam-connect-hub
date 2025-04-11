
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const VenuesPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Lieux de rencontre</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Nos lieux partenaires</CardTitle>
          <CardDescription>
            Découvrez les lieux où se déroulent les rencontres Breizhteam.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            La liste des lieux sera affichée prochainement.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default VenuesPage;
