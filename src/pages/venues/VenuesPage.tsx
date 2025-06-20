
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import VenuesList from '@/components/venues/VenuesList';

const VenuesPage: React.FC = () => {
  const { profile } = useAuth();
  const canCreateVenue = profile?.role === 'admin' || profile?.role === 'host';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Lieux de rencontre</h1>
          <p className="text-muted-foreground mt-2">
            Découvrez les lieux où se déroulent les rencontres Breizhteam.
          </p>
        </div>
        {canCreateVenue && (
          <Button asChild>
            <Link to="/venues/new">
              <Plus className="h-4 w-4 mr-2" />
              Nouveau lieu
            </Link>
          </Button>
        )}
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Nos lieux partenaires</CardTitle>
          <CardDescription>
            Explorez tous les espaces disponibles pour nos événements et rencontres.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <VenuesList />
        </CardContent>
      </Card>
    </div>
  );
};

export default VenuesPage;
