
import React from 'react';
import { useVenues } from '@/hooks/useVenues';
import VenueCard from './VenueCard';
import { Loader2 } from 'lucide-react';

const VenuesList: React.FC = () => {
  const { data: venues, isLoading, error } = useVenues();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin" />
        <span className="ml-2">Chargement des lieux...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">Erreur lors du chargement des lieux</p>
      </div>
    );
  }

  if (!venues || venues.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Aucun lieu disponible pour le moment.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {venues.map((venue) => (
        <VenueCard key={venue.id} venue={venue} />
      ))}
    </div>
  );
};

export default VenuesList;
