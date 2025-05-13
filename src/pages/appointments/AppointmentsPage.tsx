
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Calendar, Edit, Clock, MapPin, Plus, Users, Filter } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';

// Mock appointment data
const mockAppointments = {
  upcoming: [
    {
      id: 1,
      title: "Café-Networking à Rennes",
      visual: "https://images.unsplash.com/photo-1517048676732-d65bc937f952",
      date: "25 mai 2025",
      time: "09:00 - 11:00",
      location: "Café des Entrepreneurs, Rennes",
      status: "upcoming",
      attendees: 18,
      description: "Venez rencontrer les entrepreneurs locaux autour d'un café dans une ambiance conviviale."
    },
    {
      id: 2,
      title: "Atelier Business Model Canvas",
      visual: "https://images.unsplash.com/photo-1552581234-26160f608093",
      date: "2 juin 2025",
      time: "14:00 - 17:00",
      location: "Digital Square, Saint-Malo",
      status: "upcoming",
      attendees: 12,
      description: "Apprenez à structurer votre business model avec l'aide de professionnels."
    }
  ],
  ongoing: [
    {
      id: 3,
      title: "Campagne d'adhésion 2025",
      visual: "https://images.unsplash.com/photo-1552664730-d307ca884978",
      date: "1 mai - 30 juin 2025",
      time: "En cours",
      location: "En ligne",
      status: "ongoing",
      attendees: 45,
      description: "Campagne d'adhésion et renouvellement pour l'année 2025."
    }
  ],
  past: [
    {
      id: 4,
      title: "Apéro Entrepreneurs Quimper",
      visual: "https://images.unsplash.com/photo-1528605248644-14dd04022da1",
      date: "15 avril 2025",
      time: "18:30 - 21:00",
      location: "Le Comptoir des Entrepreneurs, Quimper",
      status: "past",
      attendees: 22,
      description: "Moment convivial pour échanger entre professionnels de tous secteurs."
    },
    {
      id: 5,
      title: "Formation LinkedIn et Réseaux Sociaux",
      visual: "https://images.unsplash.com/photo-1611926653458-09294b3142bf",
      date: "28 mars 2025",
      time: "09:30 - 12:30",
      location: "Tech Hub Bretagne, Lorient",
      status: "past",
      attendees: 15,
      description: "Optimisez votre présence sur LinkedIn et autres réseaux sociaux professionnels."
    },
    {
      id: 6,
      title: "Petit-déjeuner Networking",
      visual: "https://images.unsplash.com/photo-1534268756536-ceed1c93465d",
      date: "12 mars 2025",
      time: "08:00 - 10:00",
      location: "Hôtel de l'Océan, Brest",
      status: "past",
      attendees: 14,
      description: "Démarrez la journée en développant votre réseau autour d'un petit-déjeuner."
    }
  ]
};

const AppointmentsPage = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const navigate = useNavigate();

  const handleEditAppointment = (id: number) => {
    navigate(`/appointments/${id}`);
  };

  const handleCreateAppointment = () => {
    navigate('/appointments/new');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gérer Les RDV's</h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="mr-2">
              <Filter className="h-4 w-4 mr-2" />
              Affichage
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem 
              className="flex items-center cursor-pointer" 
              onClick={() => navigate('/appointments')}
            >
              <Calendar className="h-4 w-4 mr-2" />
              Liste RDV's
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="flex items-center cursor-pointer" 
              onClick={() => navigate('/appointments/new')}
            >
              <Plus className="h-4 w-4 mr-2" />
              Programmer un RDV
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button onClick={handleCreateAppointment}>
          <Plus className="h-4 w-4 mr-2" />
          Programmer un RDV
        </Button>
      </div>

      <Tabs 
        defaultValue="upcoming" 
        value={activeTab} 
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList>
          <TabsTrigger value="upcoming">À venir</TabsTrigger>
          <TabsTrigger value="ongoing">En route</TabsTrigger>
          <TabsTrigger value="past">Passés</TabsTrigger>
        </TabsList>
        
        <TabsContent value="upcoming">
          <Card>
            <CardHeader>
              <CardTitle>Événements à venir</CardTitle>
              <CardDescription>
                Liste des rendez-vous et événements planifiés.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockAppointments.upcoming.map(appointment => (
                  <div key={appointment.id} className="flex flex-col md:flex-row gap-4 border rounded-lg p-4">
                    <div className="w-full md:w-1/4">
                      <AspectRatio ratio={16/9} className="bg-muted rounded-md overflow-hidden">
                        <img
                          src={appointment.visual}
                          alt={appointment.title}
                          className="object-cover w-full h-full"
                        />
                      </AspectRatio>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-semibold">{appointment.title}</h3>
                          <div className="flex items-center text-sm text-muted-foreground mt-1">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span>{appointment.date}</span>
                            <span className="mx-2">•</span>
                            <Clock className="h-4 w-4 mr-1" />
                            <span>{appointment.time}</span>
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground mt-1">
                            <MapPin className="h-4 w-4 mr-1" />
                            <span>{appointment.location}</span>
                          </div>
                          <div className="flex items-center text-sm mt-2">
                            <Users className="h-4 w-4 mr-1" />
                            <span>{appointment.attendees} participants</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-2">{appointment.description}</p>
                        </div>
                        <Button 
                          variant="outline" 
                          size="icon"
                          onClick={() => handleEditAppointment(appointment.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="mt-4 flex justify-end">
                        <Button 
                          variant="default" 
                          size="sm"
                          onClick={() => handleEditAppointment(appointment.id)}
                        >
                          Gérer l'événement
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                {mockAppointments.upcoming.length === 0 && (
                  <div className="text-center py-10">
                    <Calendar className="h-10 w-10 mx-auto text-muted-foreground opacity-50" />
                    <p className="mt-2 text-muted-foreground">Aucun événement à venir</p>
                    <Button 
                      variant="outline" 
                      className="mt-4"
                      onClick={handleCreateAppointment}
                    >
                      Programmer un nouvel événement
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="ongoing">
          <Card>
            <CardHeader>
              <CardTitle>Événements en cours</CardTitle>
              <CardDescription>
                Événements et campagnes actuellement en cours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockAppointments.ongoing.map(appointment => (
                  <div key={appointment.id} className="flex flex-col md:flex-row gap-4 border rounded-lg p-4">
                    <div className="w-full md:w-1/4">
                      <AspectRatio ratio={16/9} className="bg-muted rounded-md overflow-hidden">
                        <img
                          src={appointment.visual}
                          alt={appointment.title}
                          className="object-cover w-full h-full"
                        />
                      </AspectRatio>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center">
                            <h3 className="text-lg font-semibold">{appointment.title}</h3>
                            <Badge className="ml-2" variant="secondary">En cours</Badge>
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground mt-1">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span>{appointment.date}</span>
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground mt-1">
                            <MapPin className="h-4 w-4 mr-1" />
                            <span>{appointment.location}</span>
                          </div>
                          <div className="flex items-center text-sm mt-2">
                            <Users className="h-4 w-4 mr-1" />
                            <span>{appointment.attendees} participants</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-2">{appointment.description}</p>
                        </div>
                        <Button 
                          variant="outline" 
                          size="icon"
                          onClick={() => handleEditAppointment(appointment.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="mt-4 flex justify-end">
                        <Button 
                          variant="default" 
                          size="sm"
                          onClick={() => handleEditAppointment(appointment.id)}
                        >
                          Gérer la campagne
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                {mockAppointments.ongoing.length === 0 && (
                  <div className="text-center py-10">
                    <Calendar className="h-10 w-10 mx-auto text-muted-foreground opacity-50" />
                    <p className="mt-2 text-muted-foreground">Aucun événement en cours</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="past">
          <Card>
            <CardHeader>
              <CardTitle>Événements passés</CardTitle>
              <CardDescription>
                Historique des rendez-vous et événements terminés.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockAppointments.past.map(appointment => (
                  <div key={appointment.id} className="flex flex-col md:flex-row gap-4 border rounded-lg p-4 bg-gray-50">
                    <div className="w-full md:w-1/4">
                      <AspectRatio ratio={16/9} className="bg-muted rounded-md overflow-hidden">
                        <img
                          src={appointment.visual}
                          alt={appointment.title}
                          className="object-cover w-full h-full opacity-80"
                        />
                      </AspectRatio>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center">
                            <h3 className="text-lg font-semibold">{appointment.title}</h3>
                            <Badge className="ml-2" variant="outline">Passé</Badge>
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground mt-1">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span>{appointment.date}</span>
                            <span className="mx-2">•</span>
                            <Clock className="h-4 w-4 mr-1" />
                            <span>{appointment.time}</span>
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground mt-1">
                            <MapPin className="h-4 w-4 mr-1" />
                            <span>{appointment.location}</span>
                          </div>
                          <div className="flex items-center text-sm mt-2">
                            <Users className="h-4 w-4 mr-1" />
                            <span>{appointment.attendees} participants</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-2">{appointment.description}</p>
                        </div>
                      </div>
                      <div className="mt-4 flex justify-end">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditAppointment(appointment.id)}
                        >
                          Voir le bilan
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                {mockAppointments.past.length === 0 && (
                  <div className="text-center py-10">
                    <Calendar className="h-10 w-10 mx-auto text-muted-foreground opacity-50" />
                    <p className="mt-2 text-muted-foreground">Aucun événement passé</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AppointmentsPage;
