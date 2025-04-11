
import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const VenueDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Détails du lieu</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Lieu #{id}</CardTitle>
          <CardDescription>
            Informations détaillées sur ce lieu de rencontre.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Les détails du lieu seront affichés ici.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default VenueDetailPage;
