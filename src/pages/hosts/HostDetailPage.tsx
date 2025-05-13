import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, Mail, MapPin, Phone, ArrowLeft } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { AspectRatio } from '@/components/ui/aspect-ratio';

// Mock host data - would be fetched from API/database in real implementation
const mockHosts = [
  {
    id: 1,
    name: "Café des Entrepreneurs",
    description: "Un espace convivial au cœur de Rennes pour des rencontres informelles. Nous disposons d'une salle privatisable pouvant accueillir jusqu'à 30 personnes, avec équipement audiovisuel. Notre café propose une large sélection de boissons et encas pour vos événements professionnels.",
    city: "Rennes",
    address: "12 rue de la Paix, 35000 Rennes",
    phone: "02.98.45.67.89",
    email: "contact@cafeentrepreneurs.com",
    website: "https://cafeentrepreneurs.com",
    logo: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    photos: [
      "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
    ],
    businessArea: "Restauration",
    facebook: "https://facebook.com/cafeentrepreneurs",
    instagram: "https://instagram.com/cafeentrepreneurs",
    linkedin: "https://linkedin.com/company/cafeentrepreneurs",
    capacity: 30,
    amenities: ["WiFi", "Projecteur", "Restauration sur place", "Climatisation"],
    pastEvents: [
      {
        id: 101,
        title: "Café Networking Mai 2025",
        date: "12 Mai 2025",
        attendees: 28
      },
      {
        id: 102,
        title: "Atelier Marketing Digital",
        date: "25 Mars 2025",
        attendees: 15
      }
    ],
    upcomingEvents: [
      {
        id: 103,
        title: "Café Networking Juin 2025",
        date: "15 Juin 2025",
        attendees: 12
      }
    ]
  },
  // Other hosts...
];

const HostDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [host, setHost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activePhoto, setActivePhoto] = useState('');

  useEffect(() => {
    // Simulate API fetch with timeout
    const fetchHost = () => {
      setLoading(true);
      setTimeout(() => {
        const foundHost = mockHosts.find(h => h.id === Number(id));
        if (foundHost) {
          setHost(foundHost);
          setActivePhoto(foundHost.photos[0]);
        }
        setLoading(false);
      }, 500);
    };
    
    fetchHost();
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[50vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-breizhteam-orange"></div>
        </div>
      </div>
    );
  }

  if (!host) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">Hôte non trouvé</h2>
          <p className="mb-6">L'hôte que vous recherchez n'existe pas ou a été supprimé.</p>
          <Button onClick={() => navigate('/hosts')}>
            Retourner à la liste des hôtes
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button 
        variant="ghost" 
        className="flex items-center mb-6" 
        onClick={() => navigate('/hosts')}
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Retour aux hôtes
      </Button>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left column - Host info */}
        <div className="w-full md:w-2/3">
          <div className="flex items-center gap-4 mb-6">
            <img 
              src={host.logo} 
              alt={host.name} 
              className="h-16 w-16 rounded-full object-cover"
            />
            <div>
              <h1 className="text-3xl font-bold">{host.name}</h1>
              <div className="flex items-center text-muted-foreground">
                <MapPin className="h-4 w-4 mr-1" />
                <span>{host.address}</span>
              </div>
            </div>
          </div>
          
          <div className="mb-8">
            <div className="relative overflow-hidden rounded-lg mb-4 border">
              <AspectRatio ratio={16/9}>
                <img 
                  src={activePhoto} 
                  alt={host.name} 
                  className="w-full h-full object-cover"
                />
              </AspectRatio>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {host.photos.map((photo: string, index: number) => (
                <button 
                  key={index}
                  onClick={() => setActivePhoto(photo)}
                  className={`h-16 w-24 rounded-md overflow-hidden border-2 flex-shrink-0 transition-all ${
                    activePhoto === photo ? 'border-breizhteam-orange' : 'border-transparent'
                  }`}
                >
                  <img 
                    src={photo} 
                    alt={`${host.name} ${index + 1}`} 
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
          
          <Tabs defaultValue="description" className="mb-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="amenities">Équipements</TabsTrigger>
              <TabsTrigger value="events">Événements</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="pt-4">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-base">{host.description}</p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="amenities" className="pt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Équipements et capacité</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <span className="font-medium">Capacité maximale:</span> {host.capacity} personnes
                  </div>
                  <div>
                    <span className="font-medium mb-2 block">Services et équipements:</span>
                    <div className="flex flex-wrap gap-2">
                      {host.amenities.map((amenity: string, index: number) => (
                        <Badge key={index} variant="outline">{amenity}</Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="events" className="pt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Événements accueillis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Événements à venir:</h3>
                    {host.upcomingEvents.length > 0 ? (
                      <ul className="space-y-2">
                        {host.upcomingEvents.map((event: any) => (
                          <li key={event.id} className="flex justify-between items-center border-b pb-2">
                            <div>
                              <div className="font-medium">{event.title}</div>
                              <div className="text-sm text-muted-foreground">{event.date}</div>
                            </div>
                            <Badge>{event.attendees} inscrits</Badge>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground">Aucun événement planifié</p>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-3">Événements passés:</h3>
                    {host.pastEvents.length > 0 ? (
                      <ul className="space-y-2">
                        {host.pastEvents.map((event: any) => (
                          <li key={event.id} className="flex justify-between items-center border-b pb-2">
                            <div>
                              <div className="font-medium">{event.title}</div>
                              <div className="text-sm text-muted-foreground">{event.date}</div>
                            </div>
                            <Badge variant="outline">{event.attendees} participants</Badge>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground">Aucun événement passé</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
        
        {/* Right column - Contact info */}
        <div className="w-full md:w-1/3">
          <Card>
            <CardHeader>
              <CardTitle>Informations de contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <div className="font-medium">Téléphone</div>
                  <a href={`tel:${host.phone}`} className="text-breizhteam-orange hover:underline">
                    {host.phone}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <div className="font-medium">Email</div>
                  <a href={`mailto:${host.email}`} className="text-breizhteam-orange hover:underline">
                    {host.email}
                  </a>
                </div>
              </div>
              
              {host.website && (
                <div className="flex items-start gap-3">
                  <Globe className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <div className="font-medium">Site web</div>
                    <a 
                      href={host.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-breizhteam-orange hover:underline"
                    >
                      {host.website.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                </div>
              )}
              
              <div className="pt-4">
                <Button className="w-full">
                  Programmer un événement ici
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <div className="mt-6">
            <h3 className="font-medium mb-3">Réseaux sociaux</h3>
            <div className="flex space-x-3">
              {host.facebook && (
                <a 
                  href={host.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                  aria-label="Facebook"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
              )}
              
              {host.instagram && (
                <a 
                  href={host.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                  aria-label="Instagram"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
              )}
              
              {host.linkedin && (
                <a 
                  href={host.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
              )}
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="font-medium mb-3">Localisation</h3>
            <div className="aspect-ratio-16/9 border rounded-md overflow-hidden">
              <iframe
                title={`Localisation de ${host.name}`}
                src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${encodeURIComponent(host.address)}`}
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div className="text-sm text-muted-foreground mt-2">{host.address}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HostDetailPage;
