
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { Event } from '@/hooks/useDashboardData';

interface UpcomingEventsCardProps {
  events: Event[];
}

const UpcomingEventsCard: React.FC<UpcomingEventsCardProps> = ({ events }) => {
  const navigate = useNavigate();
  
  return (
    <Card className="md:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle>
            <div className="flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-breizhteam-orange" />
              Événements à venir
            </div>
          </CardTitle>
          <CardDescription>
            Les prochaines rencontres du réseau
          </CardDescription>
        </div>
        <Button variant="ghost" size="sm" onClick={() => navigate('/events')}>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        {events.length > 0 ? (
          <div className="space-y-4">
            {events.map((event) => (
              <div key={event.id} className="flex justify-between p-3 border rounded-lg hover:bg-gray-50">
                <div>
                  <h3 className="font-medium">{event.title}</h3>
                  <div className="text-sm text-gray-600 flex items-center mt-1">
                    <Calendar className="h-4 w-4 mr-1" />
                    {event.date}
                  </div>
                  <div className="text-sm text-gray-600 flex items-center mt-1">
                    <MapPin className="h-4 w-4 mr-1" />
                    {event.location}
                  </div>
                </div>
                <div className="flex items-start">
                  {event.attending ? (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-md">
                      Inscrit
                    </span>
                  ) : (
                    <Button variant="outline" size="sm" onClick={() => navigate(`/events/${event.id}`)}>
                      S'inscrire
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Calendar className="h-10 w-10 mx-auto mb-3 opacity-30" />
            <p>Aucun événement à venir</p>
            <Button variant="link" onClick={() => navigate('/events')}>
              Voir tous les événements
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default UpcomingEventsCard;
