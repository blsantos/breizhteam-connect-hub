
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, MoreHorizontal, MapPin, Globe } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

// Mocked host data
const mockHosts = [
  {
    id: 1,
    name: "Café des Entrepreneurs",
    description: "Un espace convivial au cœur de Rennes pour des rencontres informelles.",
    city: "Rennes",
    address: "12 rue de la Paix, 35000 Rennes",
    phone: "02.98.45.67.89",
    email: "contact@cafeentrepreneurs.com",
    website: "https://cafeentrepreneurs.com",
    logo: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80",
    photos: ["https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"],
    businessArea: "Restauration",
    facebook: "https://facebook.com/cafeentrepreneurs",
    instagram: "https://instagram.com/cafeentrepreneurs",
    linkedin: "https://linkedin.com/company/cafeentrepreneurs"
  },
  {
    id: 2,
    name: "Digital Square",
    description: "Espace de coworking moderne avec salles de réunion équipées en matériel multimédia.",
    city: "Saint-Malo",
    address: "45 Boulevard de la Liberté, 35400 Saint-Malo",
    phone: "02.99.78.56.34",
    email: "hello@digitalsquare.fr",
    website: "https://digitalsquare.fr",
    logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
    photos: ["https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"],
    businessArea: "Coworking",
    facebook: "https://facebook.com/digitalsquare",
    instagram: "https://instagram.com/digitalsquare",
    linkedin: "https://linkedin.com/company/digitalsquare"
  },
  {
    id: 3,
    name: "Le Comptoir des Entrepreneurs",
    description: "Bar à ambiance professionnelle, idéal pour les afterworks et networking.",
    city: "Quimper",
    address: "8 Place de la Résistance, 29000 Quimper",
    phone: "02.98.90.12.34",
    email: "info@comptoirentrepreneurs.bzh",
    website: "https://comptoirentrepreneurs.bzh",
    logo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
    photos: ["https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"],
    businessArea: "Bar / Restaurant",
    facebook: "https://facebook.com/comptoirentrepreneurs",
    instagram: "https://instagram.com/comptoirentrepreneurs",
    linkedin: "https://linkedin.com/company/comptoirentrepreneurs"
  },
  {
    id: 4,
    name: "Tech Hub Bretagne",
    description: "Centre d'innovation avec espaces événementiels pour conférences tech.",
    city: "Lorient",
    address: "23 Avenue de la Mer, 56100 Lorient",
    phone: "02.97.64.87.29",
    email: "contact@techhub.bzh",
    website: "https://techhub.bzh",
    logo: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
    photos: ["https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"],
    businessArea: "Technologie",
    facebook: "https://facebook.com/techhub",
    instagram: "https://instagram.com/techhub",
    linkedin: "https://linkedin.com/company/techhub"
  }
];

const HostsPage = () => {
  const [hosts, setHosts] = useState(mockHosts);
  const [searchTerm, setSearchTerm] = useState('');
  const [cityFilter, setCityFilter] = useState('all');
  const [cities, setCities] = useState<string[]>([]);
  const [isAddHostDialogOpen, setIsAddHostDialogOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Extract unique cities for filter
    const uniqueCities = [...new Set(mockHosts.map(host => host.city))];
    setCities(uniqueCities);
  }, []);

  const filteredHosts = hosts.filter(host => {
    const matchesSearch = 
      host.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      host.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCity = cityFilter === 'all' || host.city === cityFilter;
    
    return matchesSearch && matchesCity;
  });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleCityChange = (value: string) => {
    setCityFilter(value);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setCityFilter('all');
  };

  const handleAddHost = (e: React.FormEvent) => {
    e.preventDefault();
    // Add host logic would go here
    setIsAddHostDialogOpen(false);
    // Implement actual host addition logic
  };

  const handleHostDetail = (hostId: number) => {
    navigate(`/hosts/${hostId}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gérer les Hôtes</h1>
        <Dialog open={isAddHostDialogOpen} onOpenChange={setIsAddHostDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus size={16} />
              <span>Ajouter Hôte</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Ajouter un nouvel hôte</DialogTitle>
              <DialogDescription>
                Ajoutez les informations du nouvel établissement hôte.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddHost}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom de l'établissement</Label>
                    <Input id="name" placeholder="Nom de l'établissement" required />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="businessArea">Domaine d'activité</Label>
                    <Select>
                      <SelectTrigger id="businessArea">
                        <SelectValue placeholder="Sélectionnez un domaine" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="restaurant">Restaurant</SelectItem>
                        <SelectItem value="coworking">Espace de Coworking</SelectItem>
                        <SelectItem value="hotel">Hôtel</SelectItem>
                        <SelectItem value="cafe">Café</SelectItem>
                        <SelectItem value="other">Autre</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="address">Adresse</Label>
                    <Input id="address" placeholder="Adresse complète" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="city">Ville</Label>
                    <Input id="city" placeholder="Ville" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input id="phone" placeholder="Numéro de téléphone" type="tel" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" placeholder="Description de l'établissement" rows={3} />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="logo">Logo</Label>
                    <Input id="logo" type="file" accept="image/*" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="photos">Photos du lieu</Label>
                    <Input id="photos" type="file" accept="image/*" multiple />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="website">Site Web</Label>
                    <Input id="website" placeholder="https://..." type="url" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="facebook">Facebook</Label>
                      <Input id="facebook" placeholder="URL Facebook" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="instagram">Instagram</Label>
                      <Input id="instagram" placeholder="URL Instagram" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="linkedin">LinkedIn</Label>
                      <Input id="linkedin" placeholder="URL LinkedIn" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" placeholder="Email de contact" type="email" />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Ajouter l'hôte</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Hôtes partenaires</CardTitle>
          <CardDescription>
            Gérez les établissements partenaires qui accueillent les événements Breizhteam.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <Input
                  placeholder="Rechercher un hôte..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="w-full pl-10"
                />
              </div>
              
              <Select value={cityFilter} onValueChange={handleCityChange}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Ville" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les villes</SelectItem>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {(searchTerm || cityFilter !== 'all') && (
              <div className="flex justify-between items-center">
                <div className="text-sm text-muted-foreground">
                  {filteredHosts.length} résultat(s) trouvé(s)
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={clearFilters}
                  className="text-sm"
                >
                  Effacer les filtres
                </Button>
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {filteredHosts.map((host) => (
                <Card key={host.id} className="overflow-hidden">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between">
                      <div className="flex items-center space-x-3">
                        {host.logo && (
                          <img 
                            src={host.logo} 
                            alt={host.name} 
                            className="h-10 w-10 rounded-full object-cover"
                          />
                        )}
                        <CardTitle className="text-lg">{host.name}</CardTitle>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleHostDetail(host.id)}>
                            Voir détails
                          </DropdownMenuItem>
                          <DropdownMenuItem>Modifier</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-500">Supprimer</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground mb-2">
                      <MapPin className="h-4 w-4" />
                      <span>{host.city}</span>
                    </div>
                    <p className="text-sm line-clamp-2 mb-4">{host.description}</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Globe className="h-3 w-3" />
                        {host.businessArea}
                      </Badge>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="text-xs"
                        onClick={() => handleHostDetail(host.id)}
                      >
                        Voir détails
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {filteredHosts.length === 0 && (
              <div className="text-center py-10">
                <p className="text-muted-foreground">Aucun hôte trouvé correspondant à votre recherche.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HostsPage;
