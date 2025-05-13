
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MembersShowcase } from '@/components/ui/members-showcase';
import { Calendar, MapPin, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AspectRatio } from '@/components/ui/aspect-ratio';

const HomePage = () => {
  const navigate = useNavigate();

  // Sample upcoming meetings/escales
  const upcomingEvents = [
    {
      id: 1,
      title: "Café-Networking à Rennes",
      date: "25 mai 2025",
      time: "09:00 - 11:00",
      location: "Café des Entrepreneurs, Rennes",
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952",
      hostName: "Espace Co-Working Central",
      attendees: 18,
      description: "Venez rencontrer les entrepreneurs locaux autour d'un café dans une ambiance conviviale."
    },
    {
      id: 2,
      title: "Atelier Business Model Canvas",
      date: "2 juin 2025",
      time: "14:00 - 17:00",
      location: "Digital Square, Saint-Malo",
      image: "https://images.unsplash.com/photo-1552581234-26160f608093",
      hostName: "Digital Square",
      attendees: 12,
      description: "Apprenez à structurer votre business model avec l'aide de professionnels."
    },
    {
      id: 3,
      title: "Apéro Entrepreneurs Quimper",
      date: "15 juin 2025",
      time: "18:30 - 21:00",
      location: "Le Comptoir des Entrepreneurs, Quimper",
      image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1",
      hostName: "Le Comptoir des Entrepreneurs",
      attendees: 25,
      description: "Moment convivial pour échanger entre professionnels de tous secteurs."
    }
  ];

  // Network statistics
  const networkStats = [
    { label: "Membres actifs", value: "215+", icon: <Users className="h-6 w-6 text-breizhteam-orange" /> },
    { label: "Villes couvertes", value: "12", icon: <MapPin className="h-6 w-6 text-breizhteam-orange" /> },
    { label: "Événements par an", value: "36", icon: <Calendar className="h-6 w-6 text-breizhteam-orange" /> }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-100 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Breizhteam Connections
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Le réseau des entrepreneurs bretons déterminés à développer leur business dans une ambiance conviviale
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => navigate('/register')} className="bg-breizhteam-orange hover:bg-breizhteam-orange/90">
              Rejoindre le réseau
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/appointments')}>
              Voir les événements
            </Button>
          </div>
        </div>
      </section>

      {/* Network Statistics */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Notre réseau en chiffres</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {networkStats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center p-6 border rounded-lg bg-white shadow-sm">
                <div className="mb-4 p-3 bg-gray-50 rounded-full">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-lg text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events - Escales */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Prochaines escales</h2>
            <Button variant="outline" onClick={() => navigate('/appointments')}>
              Voir tout
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="overflow-hidden">
                <div className="relative">
                  <AspectRatio ratio={16/9}>
                    <img
                      src={event.image}
                      alt={event.title}
                      className="object-cover w-full h-full"
                    />
                  </AspectRatio>
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-breizhteam-orange">
                      {event.attendees} participant{event.attendees > 1 ? 's' : ''}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <CardTitle>{event.title}</CardTitle>
                  <CardDescription>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{event.date} • {event.time}</span>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-2 mb-3">
                    <MapPin className="h-4 w-4 mt-0.5 text-gray-500" />
                    <div>
                      <div className="font-medium">{event.hostName}</div>
                      <div className="text-sm text-gray-500">{event.location}</div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">{event.description}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="default" className="w-full" onClick={() => navigate(`/appointments/${event.id}`)}>
                    S'inscrire
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Member Testimonials */}
      <MembersShowcase />

      {/* Call to Action */}
      <section className="py-16 md:py-24 bg-breizhteam-orange text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prêt à rejoindre notre communauté d'entrepreneurs ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Développez votre réseau professionnel et participez à nos événements exclusifs
          </p>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-white border-white hover:bg-white/20"
            onClick={() => navigate('/register')}
          >
            Devenir membre
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
