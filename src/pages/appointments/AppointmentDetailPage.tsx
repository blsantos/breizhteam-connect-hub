
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  Edit, 
  Trash2, 
  Share2, 
  Users, 
  Check, 
  X,
  Download,
  Mail
} from 'lucide-react';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogClose
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

// Mock appointment data
const mockAppointments = [
  {
    id: 1,
    title: "Café-Networking à Rennes",
    visual: "https://images.unsplash.com/photo-1517048676732-d65bc937f952",
    date: "25 mai 2025",
    time: "09:00 - 11:00",
    location: "Café des Entrepreneurs, Rennes",
    host: {
      id: 1,
      name: "Café des Entrepreneurs",
      address: "12 rue de la Paix, 35000 Rennes"
    },
    status: "upcoming",
    attendees: [
      { id: 101, name: "Jean Dupont", email: "jean@example.com", status: "confirmed" },
      { id: 102, name: "Marie Martin", email: "marie@example.com", status: "confirmed" },
      { id: 103, name: "Pierre Durand", email: "pierre@example.com", status: "pending" },
      { id: 104, name: "Sophie Lefebvre", email: "sophie@example.com", status: "confirmed" },
    ],
    description: "Venez rencontrer les entrepreneurs locaux autour d'un café dans une ambiance conviviale.",
    shareText: "Rejoignez-nous pour un moment de networking convivial autour d'un café. Une occasion idéale pour échanger avec d'autres entrepreneurs de la région rennaise et développer votre réseau professionnel.",
    capacity: 25
  },
  {
    id: 2,
    title: "Atelier Business Model Canvas",
    visual: "https://images.unsplash.com/photo-1552581234-26160f608093",
    date: "2 juin 2025",
    time: "14:00 - 17:00",
    location: "Digital Square, Saint-Malo",
    host: {
      id: 2,
      name: "Digital Square",
      address: "45 Boulevard de la Liberté, 35400 Saint-Malo"
    },
    status: "upcoming",
    attendees: [
      { id: 105, name: "Thomas Bernard", email: "thomas@example.com", status: "confirmed" },
      { id: 106, name: "Julie Moreau", email: "julie@example.com", status: "pending" },
    ],
    description: "Apprenez à structurer votre business model avec l'aide de professionnels.",
    shareText: "Un atelier pratique pour maîtriser l'outil Business Model Canvas et structurer votre modèle d'affaires de manière efficace. Animé par des experts, cet atelier vous permettra de repartir avec une vision claire de votre projet entrepreneurial.",
    capacity: 15
  }
];

const AppointmentDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    shareText: '',
    visual: ''
  });

  useEffect(() => {
    // Simulate API fetch
    setLoading(true);
    setTimeout(() => {
      const found = mockAppointments.find(a => a.id === Number(id));
      if (found) {
        setAppointment(found);
        setFormData({
          title: found.title,
          date: found.date,
          time: found.time,
          location: found.location,
          description: found.description,
          shareText: found.shareText,
          visual: found.visual
        });
      }
      setLoading(false);
    }, 500);
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // In a real app, you would save to the database here
    setAppointment(prev => ({
      ...prev,
      ...formData
    }));
    setIsEditing(false);
    toast.success("Modifications enregistrées avec succès");
  };

  const handleCancel = () => {
    setFormData({
      title: appointment.title,
      date: appointment.date,
      time: appointment.time,
      location: appointment.location,
      description: appointment.description,
      shareText: appointment.shareText,
      visual: appointment.visual
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    // In a real app, you would delete from the database here
    navigate('/appointments');
    toast.success("Rendez-vous supprimé avec succès");
  };

  const handleSendInvitations = () => {
    // Simulate sending invitations
    toast.success("Invitations envoyées avec succès");
  };

  const handleAttendeeStatusChange = (attendeeId: number, newStatus: string) => {
    // In a real app, you would update the database here
    setAppointment(prev => ({
      ...prev,
      attendees: prev.attendees.map((att: any) => 
        att.id === attendeeId ? { ...att, status: newStatus } : att
      )
    }));
    toast.success("Statut du participant mis à jour");
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[50vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-breizhteam-orange"></div>
        </div>
      </div>
    );
  }

  if (!appointment) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">Rendez-vous non trouvé</h2>
          <p className="mb-6">Le rendez-vous que vous recherchez n'existe pas ou a été supprimé.</p>
          <Button onClick={() => navigate('/appointments')}>
            Retourner à la liste des rendez-vous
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
        onClick={() => navigate('/appointments')}
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Retour aux rendez-vous
      </Button>
      
      <div className="flex justify-between items-start mb-6">
        <h1 className="text-3xl font-bold">{appointment.title}</h1>
        <div className="flex space-x-2">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={handleCancel}>
                <X className="h-4 w-4 mr-2" />
                Annuler
              </Button>
              <Button onClick={handleSave}>
                <Check className="h-4 w-4 mr-2" />
                Enregistrer
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                <Edit className="h-4 w-4 mr-2" />
                Modifier
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Supprimer
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Êtes-vous sûr de vouloir supprimer ce rendez-vous?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Cette action est irréversible et supprimera définitivement le rendez-vous ainsi que toutes les inscriptions associées.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Annuler</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete}>Supprimer</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content - left 2/3 */}
        <div className="lg:col-span-2 space-y-6">
          {/* Event details */}
          <Card>
            <CardHeader>
              <CardTitle>Détails de l'événement</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Titre de l'événement</Label>
                    <Input 
                      id="title" 
                      name="title" 
                      value={formData.title} 
                      onChange={handleChange} 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date">Date</Label>
                      <Input 
                        id="date" 
                        name="date" 
                        value={formData.date} 
                        onChange={handleChange}
                      />
                    </div>
                    <div>
                      <Label htmlFor="time">Horaire</Label>
                      <Input 
                        id="time" 
                        name="time" 
                        value={formData.time} 
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="location">Lieu</Label>
                    <Input 
                      id="location" 
                      name="location" 
                      value={formData.location} 
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea 
                      id="description" 
                      name="description" 
                      value={formData.description} 
                      onChange={handleChange}
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label htmlFor="visual">Visuel (URL)</Label>
                    <Input 
                      id="visual" 
                      name="visual" 
                      value={formData.visual} 
                      onChange={handleChange}
                    />
                    {formData.visual && (
                      <div className="mt-2 relative w-full h-32 rounded-md overflow-hidden">
                        <img 
                          src={formData.visual} 
                          alt="Aperçu" 
                          className="object-cover w-full h-full" 
                        />
                      </div>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="shareText">Texte de partage</Label>
                    <Textarea 
                      id="shareText" 
                      name="shareText" 
                      value={formData.shareText} 
                      onChange={handleChange}
                      rows={4}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative overflow-hidden rounded-lg mb-4 border">
                    <AspectRatio ratio={16/9}>
                      <img 
                        src={appointment.visual} 
                        alt={appointment.title} 
                        className="w-full h-full object-cover"
                      />
                    </AspectRatio>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-4 sm:items-center">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-gray-100 rounded-full">
                        <Calendar className="h-5 w-5 text-breizhteam-orange" />
                      </div>
                      <div>
                        <p className="font-medium">Date</p>
                        <p className="text-muted-foreground">{appointment.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-gray-100 rounded-full">
                        <Clock className="h-5 w-5 text-breizhteam-orange" />
                      </div>
                      <div>
                        <p className="font-medium">Horaire</p>
                        <p className="text-muted-foreground">{appointment.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-gray-100 rounded-full">
                        <Users className="h-5 w-5 text-breizhteam-orange" />
                      </div>
                      <div>
                        <p className="font-medium">Participants</p>
                        <p className="text-muted-foreground">
                          {appointment.attendees.length} / {appointment.capacity}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-gray-100 rounded-full flex-shrink-0">
                      <MapPin className="h-5 w-5 text-breizhteam-orange" />
                    </div>
                    <div>
                      <p className="font-medium">Lieu</p>
                      <p className="text-muted-foreground">{appointment.host.name}</p>
                      <p className="text-sm text-muted-foreground">{appointment.host.address}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-2">Description</h3>
                    <p className="text-muted-foreground">{appointment.description}</p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-2">Texte de partage</h3>
                    <div className="bg-gray-50 p-4 rounded-md border">
                      <p className="text-muted-foreground whitespace-pre-line">{appointment.shareText}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Attendees section */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Participants ({appointment.attendees.length} / {appointment.capacity})</CardTitle>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Mail className="h-4 w-4 mr-2" />
                      Envoyer invitations
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Envoyer des invitations</DialogTitle>
                      <DialogDescription>
                        Envoyez des invitations par email aux participants potentiels.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div>
                        <Label htmlFor="emails">Emails (séparés par des virgules)</Label>
                        <Textarea 
                          id="emails" 
                          placeholder="email1@example.com, email2@example.com"
                          rows={3}
                        />
                      </div>
                      <div>
                        <Label htmlFor="message">Message personnalisé</Label>
                        <Textarea 
                          id="message"
                          defaultValue={`Bonjour,\n\nJe vous invite à participer à notre événement "${appointment.title}" qui aura lieu le ${appointment.date}.\n\nCordialement,`}
                          rows={5}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button variant="outline">Annuler</Button>
                      </DialogClose>
                      <Button onClick={handleSendInvitations}>Envoyer</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {appointment.attendees.length > 0 ? (
                  <div className="border rounded-md divide-y">
                    <div className="grid grid-cols-3 gap-2 p-3 font-medium bg-gray-50 text-sm">
                      <div>Nom</div>
                      <div>Email</div>
                      <div>Statut</div>
                    </div>
                    {appointment.attendees.map((attendee: any) => (
                      <div key={attendee.id} className="grid grid-cols-3 gap-2 p-3 text-sm">
                        <div>{attendee.name}</div>
                        <div className="text-muted-foreground">{attendee.email}</div>
                        <div>
                          <Badge 
                            variant={attendee.status === "confirmed" ? "default" : "outline"}
                            className="cursor-pointer"
                            onClick={() => handleAttendeeStatusChange(
                              attendee.id, 
                              attendee.status === "confirmed" ? "pending" : "confirmed"
                            )}
                          >
                            {attendee.status === "confirmed" ? "Confirmé" : "En attente"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-muted-foreground">
                    Aucun participant pour le moment
                  </div>
                )}
                <div className="flex justify-between mt-4">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Exporter la liste
                  </Button>
                  <Button variant="outline" size="sm">
                    <Users className="h-4 w-4 mr-2" />
                    Ajouter des participants
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - right 1/3 */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full">
                <Users className="h-4 w-4 mr-2" />
                Gérer les inscriptions
              </Button>
              <Button variant="outline" className="w-full">
                <Share2 className="h-4 w-4 mr-2" />
                Partager l'événement
              </Button>
              <Button variant="outline" className="w-full">
                <Download className="h-4 w-4 mr-2" />
                Exporter les détails
              </Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Informations sur l'hôte</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium">{appointment.host.name}</p>
                  <p className="text-sm text-muted-foreground">{appointment.host.address}</p>
                </div>
              </div>
              <Button variant="outline" className="w-full" onClick={() => navigate(`/hosts/${appointment.host.id}`)}>
                Voir les détails de l'hôte
              </Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Statistiques</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-md text-center">
                  <p className="text-2xl font-bold">{appointment.attendees.length}</p>
                  <p className="text-sm text-muted-foreground">Participants</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-md text-center">
                  <p className="text-2xl font-bold">
                    {appointment.attendees.filter((a: any) => a.status === "confirmed").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Confirmés</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-md text-center">
                  <p className="text-2xl font-bold">
                    {appointment.attendees.filter((a: any) => a.status === "pending").length}
                  </p>
                  <p className="text-sm text-muted-foreground">En attente</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-md text-center">
                  <p className="text-2xl font-bold">
                    {appointment.capacity - appointment.attendees.length}
                  </p>
                  <p className="text-sm text-muted-foreground">Places restantes</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AppointmentDetailPage;
