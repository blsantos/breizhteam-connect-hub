
import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Users, MessageSquare, Bell, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { supabase } from '@/lib/supabase';

const DashboardPage: React.FC = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const [recentMembers, setRecentMembers] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // These would be real Supabase queries in the final implementation
        // For now, using mock data
        
        // Mock upcoming events
        const mockEvents = [
          {
            id: 1,
            title: "Apéro Business",
            date: "25 Avril 2025",
            location: "Le Café des Entrepreneurs, Rennes",
            attending: true
          },
          {
            id: 2,
            title: "Workshop Marketing Digital",
            date: "10 Mai 2025",
            location: "Espace Coworking, Saint-Malo",
            attending: false
          }
        ];
        
        // Mock recent members
        const mockMembers = [
          {
            id: 1,
            full_name: "Sophie Martin",
            company: "Design Studio",
            business_area: "marketing",
            avatar_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
          },
          {
            id: 2,
            full_name: "Marc Dupont",
            company: "Bretagne Tech",
            business_area: "technology",
            avatar_url: null
          },
          {
            id: 3,
            full_name: "Julie Moreau",
            company: "Eco Solutions",
            business_area: "manufacturing",
            avatar_url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
          }
        ];
        
        // Mock notifications
        const mockNotifications = [
          {
            id: 1,
            type: "event",
            message: "Nouvel événement: Apéro Business le 25 Avril",
            date: "il y a 2 jours",
            read: false
          },
          {
            id: 2,
            type: "member",
            message: "Sophie Martin a rejoint le réseau",
            date: "il y a 4 jours",
            read: true
          },
          {
            id: 3,
            type: "message",
            message: "Nouveau message de Thomas Legrand",
            date: "il y a 1 semaine",
            read: false
          }
        ];
        
        setUpcomingEvents(mockEvents);
        setRecentMembers(mockMembers);
        setNotifications(mockNotifications);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);

  // Helper function to get initials from full name
  const getInitials = (name: string) => {
    if (!name) return '?';
    
    const names = name.split(' ');
    if (names.length >= 2) {
      return `${names[0][0]}${names[1][0]}`;
    }
    return names[0][0] || '?';
  };
  
  // Helper function to get business area label
  const getBusinessAreaLabel = (area: string) => {
    const areas: Record<string, string> = {
      'consulting': 'Conseil',
      'marketing': 'Marketing',
      'technology': 'Technologie',
      'finance': 'Finance',
      'health': 'Santé',
      'retail': 'Commerce',
      'manufacturing': 'Industrie',
      'education': 'Éducation',
      'other': 'Autre'
    };
    
    return areas[area] || area;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-breizhteam-orange"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold">Bonjour, {profile?.full_name || 'membre'} 👋</h1>
              <p className="text-gray-600">
                Bienvenue dans votre espace membre Breizhteam Connections
              </p>
            </div>
            <div className="flex space-x-3">
              <Button onClick={() => navigate('/profile')}>
                Mon profil
              </Button>
              <Button variant="outline" onClick={() => navigate('/events')}>
                Voir les événements
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Upcoming Events */}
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
            {upcomingEvents.length > 0 ? (
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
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
        
        {/* Notifications */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle>
                <div className="flex items-center">
                  <Bell className="h-5 w-5 mr-2 text-breizhteam-orange" />
                  Notifications
                </div>
              </CardTitle>
              <CardDescription>
                Restez informé des actualités
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/notifications')}>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            {notifications.length > 0 ? (
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id} 
                    className={`p-3 border rounded-lg hover:bg-gray-50 ${notification.read ? '' : 'border-l-4 border-l-breizhteam-orange'}`}
                  >
                    <p className="text-sm">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{notification.date}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Bell className="h-10 w-10 mx-auto mb-3 opacity-30" />
                <p>Aucune notification</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Members */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle>
              <div className="flex items-center">
                <Users className="h-5 w-5 mr-2 text-breizhteam-orange" />
                Nouveaux membres
              </div>
            </CardTitle>
            <CardDescription>
              Les derniers entrepreneurs à rejoindre le réseau
            </CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/members')}>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentMembers.map((member) => (
              <div key={member.id} className="flex items-center p-3 border rounded-lg hover:bg-gray-50">
                <Avatar className="h-10 w-10 mr-3">
                  <AvatarImage src={member.avatar_url} />
                  <AvatarFallback>{getInitials(member.full_name)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">{member.full_name}</h3>
                  <p className="text-sm text-gray-600">{member.company}</p>
                  <span className="inline-block mt-1 text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                    {getBusinessAreaLabel(member.business_area)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardPage;
