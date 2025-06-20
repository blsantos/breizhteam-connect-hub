
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Users, Phone, Globe, Mail } from 'lucide-react';
import type { Venue } from '@/hooks/useVenues';

interface VenueCardProps {
  venue: Venue;
}

const VenueCard: React.FC<VenueCardProps> = ({ venue }) => {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <Link to={`/venues/${venue.id}`}>
        {venue.image_url && (
          <div className="aspect-video overflow-hidden rounded-t-lg">
            <img
              src={venue.image_url}
              alt={venue.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="truncate">{venue.name}</span>
            <Badge variant="secondary">{venue.status}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
              <span className="truncate">{venue.address}, {venue.city}</span>
            </div>
            
            {venue.capacity && (
              <div className="flex items-center text-sm text-muted-foreground">
                <Users className="h-4 w-4 mr-2" />
                <span>Capacité : {venue.capacity} personnes</span>
              </div>
            )}

            {venue.phone && (
              <div className="flex items-center text-sm text-muted-foreground">
                <Phone className="h-4 w-4 mr-2" />
                <span>{venue.phone}</span>
              </div>
            )}

            {venue.website && (
              <div className="flex items-center text-sm text-muted-foreground">
                <Globe className="h-4 w-4 mr-2" />
                <span className="truncate">{venue.website}</span>
              </div>
            )}

            {venue.email && (
              <div className="flex items-center text-sm text-muted-foreground">
                <Mail className="h-4 w-4 mr-2" />
                <span className="truncate">{venue.email}</span>
              </div>
            )}

            {venue.description && (
              <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                {venue.description}
              </p>
            )}

            {venue.amenities && venue.amenities.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {venue.amenities.slice(0, 3).map((amenity, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {amenity}
                  </Badge>
                ))}
                {venue.amenities.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{venue.amenities.length - 3}
                  </Badge>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Link>
    </Card>
  );
};

export default VenueCard;
