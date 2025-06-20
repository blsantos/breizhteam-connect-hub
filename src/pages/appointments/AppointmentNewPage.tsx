import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Calendar, MapPin, Search, Plus } from 'lucide-react';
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
import { toast } from 'sonner';
import { useVenues, useCreateVenue } from '@/hooks/useVenues';
import { useAuth } from '@/contexts/AuthContext';

const AppointmentNewPage = () => {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const { data: venues, isLoading: venuesLoading } = useVenues();
  const createVenue = useCreateVenue();
  
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    host: '',
    description: '',
    invitationTitle: '',
    invitationText: '',
    capacity: '30',
    visual: null
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [isHostDialogOpen, setIsHostDialogOpen] = useState(false);
  const [newHostData, setNewHostData] = useState({
    name: '',
    address: '',
    city: '',
    description: '',
    phone: '',
    email: '',
    website: '',
    capacity: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleHostSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleNewHostChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewHostData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddNewHost = async () => {
    try {
      const newVenue = await createVenue.mutateAsync({
        name: newHostData.name,
        address: newHostData.address,
        city: newHostData.city,
        description: newHostData.description,
        phone: newHostData.phone,
        email: newHostData.email,
        website: newHostData.website,
        capacity: newHostData.capacity ? parseInt(newHostData.capacity) : undefined,
        host_id: profile?.id,
        status: profile?.role === 'admin' ? 'active' : 'pending'
      });
      
      // Sélectionner automatiquement le nouveau lieu créé
      setFormData(prev => ({ ...prev, host: newVenue.id }));
      setIsHostDialogOpen(false);
      
      // Reset the form
      setNewHostData({
        name: '',
        address: '',
        city: '',
        description: '',
        phone: '',
        email: '',
        website: '',
        capacity: ''
      });
    } catch (error) {
      console.error('Error creating venue:', error);
    }
  };

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would save to the database here
    toast.success("Rendez-vous créé avec succès");
    navigate('/appointments');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // In a real app, you would upload the file here
      setFormData(prev => ({ ...prev, visual: e.target.files![0] }));
    }
  };

  // Filter venues based on search
  const filteredVenues = venues?.filter(venue => 
    venue.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    venue.city.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const selectedVenue = venues?.find(venue => venue.id === formData.host);

  const canCreateVenue = profile?.role === 'admin' || profile?.role === 'host';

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
      
      <h1 className="text-3xl font-bold mb-8">Programmer un RDV</h1>
      
      <form onSubmit={handleCreateAppointment}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Détails de l'événement</CardTitle>
                <CardDescription>
                  Complétez les informations nécessaires pour programmer un nouveau rendez-vous.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Titre de l'événement</Label>
                    <Input
                      id="title"
                      name="title"
                      placeholder="Entrez un titre pour votre événement"
                      value={formData.title}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">Heure</Label>
                      <Input
                        id="time"
                        name="time"
                        type="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="host">Lieu (Hôte)</Label>
                    <div className="flex items-center space-x-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="host-search"
                          placeholder="Rechercher un lieu..."
                          value={searchTerm}
                          onChange={handleHostSearch}
                          className="pl-8"
                        />
                      </div>
                      {canCreateVenue && (
                        <Dialog open={isHostDialogOpen} onOpenChange={setIsHostDialogOpen}>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="icon" className="shrink-0">
                              <Plus className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Ajouter un nouveau lieu</DialogTitle>
                              <DialogDescription>
                                Complétez les informations pour ajouter un nouvel établissement hôte.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="space-y-2">
                                <Label htmlFor="new-host-name">Nom de l'établissement *</Label>
                                <Input
                                  id="new-host-name"
                                  name="name"
                                  value={newHostData.name}
                                  onChange={handleNewHostChange}
                                  required
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="new-host-address">Adresse *</Label>
                                <Input
                                  id="new-host-address"
                                  name="address"
                                  value={newHostData.address}
                                  onChange={handleNewHostChange}
                                  required
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="new-host-city">Ville *</Label>
                                <Input
                                  id="new-host-city"
                                  name="city"
                                  value={newHostData.city}
                                  onChange={handleNewHostChange}
                                  required
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="new-host-description">Description</Label>
                                <Textarea
                                  id="new-host-description"
                                  name="description"
                                  value={newHostData.description}
                                  onChange={handleNewHostChange}
                                  rows={2}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="new-host-phone">Téléphone</Label>
                                <Input
                                  id="new-host-phone"
                                  name="phone"
                                  value={newHostData.phone}
                                  onChange={handleNewHostChange}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="new-host-email">Email</Label>
                                <Input
                                  id="new-host-email"
                                  name="email"
                                  type="email"
                                  value={newHostData.email}
                                  onChange={handleNewHostChange}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="new-host-website">Site web</Label>
                                <Input
                                  id="new-host-website"
                                  name="website"
                                  value={newHostData.website}
                                  onChange={handleNewHostChange}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="new-host-capacity">Capacité</Label>
                                <Input
                                  id="new-host-capacity"
                                  name="capacity"
                                  type="number"
                                  value={newHostData.capacity}
                                  onChange={handleNewHostChange}
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <DialogClose asChild>
                                <Button variant="outline">Annuler</Button>
                              </DialogClose>
                              <Button 
                                onClick={handleAddNewHost}
                                disabled={createVenue.isPending || !newHostData.name || !newHostData.address || !newHostData.city}
                              >
                                {createVenue.isPending ? "Ajout..." : "Ajouter"}
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      )}
                    </div>
                    
                    {venuesLoading && (
                      <div className="text-sm text-muted-foreground mt-2">
                        Chargement des lieux...
                      </div>
                    )}
                    
                    {!venuesLoading && filteredVenues.length > 0 && (
                      <div className="mt-2 border rounded-md divide-y max-h-60 overflow-y-auto">
                        {filteredVenues.map(venue => (
                          <label
                            key={venue.id}
                            className="flex items-start p-3 hover:bg-gray-50 cursor-pointer"
                          >
                            <input
                              type="radio"
                              name="host"
                              value={venue.id}
                              checked={formData.host === venue.id}
                              onChange={() => handleSelectChange('host', venue.id)}
                              className="mt-1"
                            />
                            <div className="ml-3">
                              <div className="font-medium">{venue.name}</div>
                              <div className="flex items-center text-sm text-muted-foreground">
                                <MapPin className="h-3 w-3 mr-1" />
                                <span>{venue.address}, {venue.city}</span>
                              </div>
                              {venue.capacity && (
                                <div className="text-xs text-muted-foreground">
                                  Capacité: {venue.capacity} personnes
                                </div>
                              )}
                            </div>
                          </label>
                        ))}
                      </div>
                    )}
                    
                    {!venuesLoading && searchTerm && filteredVenues.length === 0 && (
                      <div className="text-sm text-muted-foreground mt-2">
                        {canCreateVenue 
                          ? "Aucun lieu trouvé. Utilisez le bouton + pour en ajouter un nouveau."
                          : "Aucun lieu trouvé."
                        }
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description">Description de l'événement</Label>
                    <Textarea
                      id="description"
                      name="description"
                      placeholder="Décrivez votre événement en quelques phrases..."
                      value={formData.description}
                      onChange={handleChange}
                      rows={3}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="capacity">Capacité d'accueil</Label>
                    <Select value={formData.capacity} onValueChange={(value) => handleSelectChange('capacity', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez une capacité" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10 personnes</SelectItem>
                        <SelectItem value="20">20 personnes</SelectItem>
                        <SelectItem value="30">30 personnes</SelectItem>
                        <SelectItem value="50">50 personnes</SelectItem>
                        <SelectItem value="100">100 personnes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="visual">Visuel de l'événement</Label>
                    <Input
                      id="visual"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                    <p className="text-xs text-muted-foreground">
                      Format recommandé: JPG ou PNG, 1200x630px
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Invitation</CardTitle>
                <CardDescription>
                  Personnalisez le texte qui sera envoyé aux participants.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="invitationTitle">Titre de l'invitation</Label>
                    <Input
                      id="invitationTitle"
                      name="invitationTitle"
                      placeholder="Titre qui apparaîtra dans l'email d'invitation"
                      value={formData.invitationTitle}
                      onChange={handleChange}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="invitationText">Texte de l'invitation</Label>
                    <Textarea
                      id="invitationText"
                      name="invitationText"
                      placeholder="Rédigez ici le texte de votre invitation..."
                      value={formData.invitationText}
                      onChange={handleChange}
                      rows={6}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Variables disponibles: {'{nom}'}, {'{date}'}, {'{heure}'}, {'{lieu}'}</span>
                      <span>Mise en forme simple supportée</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Résumé</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {formData.title && (
                    <div className="space-y-1">
                      <p className="font-medium">Événement</p>
                      <p className="text-sm text-muted-foreground">{formData.title}</p>
                    </div>
                  )}
                  
                  {formData.date && (
                    <div className="space-y-1">
                      <p className="font-medium">Date et heure</p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span>{formData.date} {formData.time && `à ${formData.time}`}</span>
                      </div>
                    </div>
                  )}
                  
                  {selectedVenue && (
                    <div className="space-y-1">
                      <p className="font-medium">Lieu</p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span>
                          {selectedVenue.name}, {selectedVenue.city}
                        </span>
                      </div>
                    </div>
                  )}
                  
                  {formData.capacity && (
                    <div className="space-y-1">
                      <p className="font-medium">Capacité</p>
                      <p className="text-sm text-muted-foreground">{formData.capacity} personnes</p>
                    </div>
                  )}
                  
                  {(!formData.title && !formData.date && !formData.host) && (
                    <div className="text-center py-6 text-muted-foreground">
                      Complétez le formulaire pour voir le résumé de votre événement
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" type="submit">Créer le Rendez-vous</Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Options avancées</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="registration-required" className="cursor-pointer">
                      Inscription requise
                    </Label>
                    <input
                      type="checkbox"
                      id="registration-required"
                      className="h-4 w-4"
                      defaultChecked
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="visible-to-members" className="cursor-pointer">
                      Visible uniquement aux membres
                    </Label>
                    <input
                      type="checkbox"
                      id="visible-to-members"
                      className="h-4 w-4"
                      defaultChecked
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="send-reminders" className="cursor-pointer">
                      Envoi de rappels automatiques
                    </Label>
                    <input
                      type="checkbox"
                      id="send-reminders"
                      className="h-4 w-4"
                      defaultChecked
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AppointmentNewPage;
