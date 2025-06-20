
import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useVenue, useCreateVenue, useUpdateVenue } from '@/hooks/useVenues';
import VenueForm from '@/components/venues/VenueForm';

const VenueFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { profile } = useAuth();
  
  const isEditing = id !== 'new';
  const { data: venue, isLoading: venueLoading } = useVenue(isEditing ? id! : '');
  const createVenue = useCreateVenue();
  const updateVenue = useUpdateVenue();

  const canManageVenues = profile?.role === 'admin' || profile?.role === 'host';

  if (!canManageVenues) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link to="/venues">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour aux lieux
            </Link>
          </Button>
        </div>
        <div className="text-center py-8">
          <p className="text-muted-foreground">
            Vous n'avez pas les permissions nécessaires pour gérer les lieux.
          </p>
        </div>
      </div>
    );
  }

  if (isEditing && venueLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-breizhteam-orange"></div>
      </div>
    );
  }

  const handleSubmit = async (data: any) => {
    try {
      if (isEditing && venue) {
        await updateVenue.mutateAsync({ id: venue.id, ...data });
        navigate(`/venues/${venue.id}`);
      } else {
        const newVenue = await createVenue.mutateAsync({
          ...data,
          host_id: profile?.id,
          status: profile?.role === 'admin' ? 'active' : 'pending'
        });
        navigate(`/venues/${newVenue.id}`);
      }
    } catch (error) {
      console.error('Error saving venue:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" asChild>
          <Link to={isEditing && venue ? `/venues/${venue.id}` : '/venues'}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">
          {isEditing ? 'Modifier le lieu' : 'Créer un nouveau lieu'}
        </h1>
      </div>

      <VenueForm
        venue={venue}
        onSubmit={handleSubmit}
        isLoading={createVenue.isPending || updateVenue.isPending}
      />
    </div>
  );
};

export default VenueFormPage;
