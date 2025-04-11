
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  
  // Example data - This would come from Supabase in the real app
  const upcomingEvents = [
    {
      id: 1,
      title: "Apéro Business",
      date: "25 Avril 2025",
      location: "Le Café des Entrepreneurs, Rennes",
      imageUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      title: "Workshop Marketing Digital",
      date: "10 Mai 2025",
      location: "Espace Coworking, Saint-Malo",
      imageUrl: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
    }
  ];
  
  const venues = [
    {
      id: 1,
      name: "Le Café des Entrepreneurs",
      city: "Rennes",
      description: "Un lieu chaleureux au cœur de Rennes",
      imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      name: "Espace Coworking",
      city: "Saint-Malo",
      description: "Espace moderne avec vue sur la mer",
      imageUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
    }
  ];
  
  const testimonials = [
    {
      id: 1,
      text: "Breizhteam m'a permis de développer mon réseau professionnel et de trouver de nouveaux clients en quelques mois seulement.",
      author: "Marie Guichard",
      company: "Agence Web Design",
      imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
    },
    {
      id: 2,
      text: "Les événements organisés sont toujours de qualité et dans des lieux exceptionnels. Une vraie communauté d'entrepreneurs dynamiques !",
      author: "Thomas Legrand",
      company: "Startup Bretonne",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent opacity-90"></div>
          <img 
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
            alt="Bretagne" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Breizhteam Connections
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Le réseau d'entrepreneurs en Bretagne qui connecte les talents, développe les opportunités et valorise le territoire.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                className="bg-breizhteam-orange hover:bg-opacity-90 text-white px-6 py-3"
                onClick={() => navigate('/register')}
              >
                Rejoindre le réseau
              </Button>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-gray-900 px-6 py-3"
                onClick={() => navigate('/events')}
              >
                Découvrir nos événements
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pourquoi rejoindre Breizhteam Connections ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un réseau dynamique au service des entrepreneurs bretons
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg text-center">
              <div className="w-16 h-16 bg-breizhteam-orange rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Un réseau puissant</h3>
              <p className="text-gray-600">
                Connectez-vous avec des entrepreneurs locaux partageant vos valeurs et développez votre réseau professionnel.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-lg text-center">
              <div className="w-16 h-16 bg-breizhteam-orange rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Des événements de qualité</h3>
              <p className="text-gray-600">
                Participez à des rencontres régulières dans des lieux exceptionnels pour échanger et créer des opportunités.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-lg text-center">
              <div className="w-16 h-16 bg-breizhteam-orange rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Ancrage territorial</h3>
              <p className="text-gray-600">
                Valorisez le territoire breton et développez votre activité en local avec des partenaires de confiance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Prochains événements
            </h2>
            <Button 
              variant="outline" 
              onClick={() => navigate('/events')}
              className="flex items-center"
            >
              Voir tous les événements
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <img 
                    src={event.imageUrl} 
                    alt={event.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                  <div className="flex items-center text-gray-600 mb-2">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{event.location}</span>
                  </div>
                  <Button 
                    onClick={() => navigate(`/events/${event.id}`)}
                    className="w-full bg-breizhteam-orange hover:bg-opacity-90"
                  >
                    S'inscrire
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Venues Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Nos lieux de rencontre
            </h2>
            <Button 
              variant="outline" 
              onClick={() => navigate('/venues')}
              className="flex items-center"
            >
              Découvrir tous les lieux
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {venues.map((venue) => (
              <Card key={venue.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <img 
                    src={venue.imageUrl} 
                    alt={venue.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{venue.name}</h3>
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{venue.city}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{venue.description}</p>
                  <Button 
                    variant="outline"
                    onClick={() => navigate(`/venues/${venue.id}`)}
                  >
                    En savoir plus
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ce que disent nos membres
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Découvrez les témoignages des entrepreneurs qui ont rejoint notre réseau
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-800 p-6 rounded-lg">
                <p className="italic text-gray-300 mb-6">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <img 
                    src={testimonial.imageUrl} 
                    alt={testimonial.author} 
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-medium">{testimonial.author}</h4>
                    <p className="text-sm text-gray-400">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-breizhteam-orange text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prêt à rejoindre notre réseau ?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Adhérez à Breizhteam Connections et développez votre entreprise grâce à un réseau professionnel engagé et dynamique.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              className="bg-white text-breizhteam-orange hover:bg-gray-100 px-6 py-3"
              onClick={() => navigate('/register')}
            >
              Devenir membre
            </Button>
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-breizhteam-orange px-6 py-3"
              onClick={() => navigate('/events')}
            >
              Voir nos événements
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
