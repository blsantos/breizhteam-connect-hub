
import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const EventDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Détails de l'événement</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Événement #{id}</CardTitle>
          <CardDescription>
            Informations détaillées sur cet événement.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Les détails de l'événement seront affichés ici.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default EventDetailPage;
