
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import MembersImport from '@/components/members/MembersImport';
import MembersList from '@/components/members/MembersList';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { X, Shield } from 'lucide-react';

const MembersPage: React.FC = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [businessAreaFilter, setBusinessAreaFilter] = useState('all');
  const [sphereFilter, setSphereFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  
  const [businessAreas, setBusinessAreas] = useState<string[]>([]);
  const [professionalSpheres, setProfessionalSpheres] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [roles, setRoles] = useState<string[]>([]);
  
  const { profile } = useAuth();
  const isAdmin = profile?.role === 'admin';

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      
      // First, get profiles for role information
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('*')
        .order('full_name', { ascending: true });
        
      if (profilesError) {
        throw profilesError;
      }
      
      // Then get members data
      const { data: membersData, error: membersError } = await supabase
        .from('members')
        .select('*')
        .order('full_name', { ascending: true });

      if (membersError) {
        throw membersError;
      }

      // Merge profiles and members data
      let combinedData = membersData || [];
      
      // Add role information from profiles to members
      if (profilesData) {
        combinedData = combinedData.map(member => {
          const matchingProfile = profilesData.find(profile => profile.id === member.user_id);
          return {
            ...member,
            role: matchingProfile?.role || 'member'
          };
        });
      }
      
      setMembers(combinedData);
      
      // Extract unique values for filters
      if (combinedData) {
        const areas = [...new Set(combinedData.map(member => member.business_area).filter(Boolean))];
        const spheres = [...new Set(combinedData.map(member => member.professional_sphere).filter(Boolean))];
        const memberCities = [...new Set(combinedData.map(member => member.city).filter(Boolean))];
        const memberRoles = [...new Set(combinedData.map(member => member.role).filter(Boolean))];
        
        setBusinessAreas(areas);
        setProfessionalSpheres(spheres);
        setCities(memberCities);
        setRoles(memberRoles);
      }
    } catch (error) {
      console.error('Error fetching members:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMembers = members.filter(member => {
    const matchesSearch = 
      member.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      member.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.business_area?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.professional_sphere?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.bio?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBusinessArea = businessAreaFilter === 'all' || member.business_area === businessAreaFilter;
    const matchesSphere = sphereFilter === 'all' || member.professional_sphere === sphereFilter;
    const matchesCity = cityFilter === 'all' || member.city === cityFilter;
    const matchesRole = roleFilter === 'all' || member.role === roleFilter;
    
    return matchesSearch && matchesBusinessArea && matchesSphere && matchesCity && matchesRole;
  });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleBusinessAreaChange = (value: string) => {
    setBusinessAreaFilter(value);
  };

  const handleSphereChange = (value: string) => {
    setSphereFilter(value);
  };

  const handleCityChange = (value: string) => {
    setCityFilter(value);
  };
  
  const handleRoleChange = (value: string) => {
    setRoleFilter(value);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setBusinessAreaFilter('all');
    setSphereFilter('all');
    setCityFilter('all');
    setRoleFilter('all');
  };

  const handleImportComplete = () => {
    fetchMembers();
  };

  const activeFiltersCount = [
    businessAreaFilter !== 'all',
    sphereFilter !== 'all',
    cityFilter !== 'all',
    roleFilter !== 'all',
    searchTerm !== '',
  ].filter(Boolean).length;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Annuaire des Membres</h1>
      
      <Tabs defaultValue="directory">
        <TabsList>
          <TabsTrigger value="directory">Annuaire</TabsTrigger>
          {isAdmin && <TabsTrigger value="import">Importer des membres</TabsTrigger>}
        </TabsList>
        
        <TabsContent value="directory" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Membres de Breizhteam</CardTitle>
              <CardDescription>
                Consultez la liste des membres du réseau et découvrez leurs profils.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col space-y-4">
                <div className="flex-1">
                  <Input
                    placeholder="Rechercher un membre, une entreprise, une description..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="w-full"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Select value={businessAreaFilter} onValueChange={handleBusinessAreaChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Domaine d'activité" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les domaines</SelectItem>
                      {businessAreas.map((area) => (
                        <SelectItem key={area} value={area}>
                          {area}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={sphereFilter} onValueChange={handleSphereChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sphère professionnelle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes les sphères</SelectItem>
                      {professionalSpheres.map((sphere) => (
                        <SelectItem key={sphere} value={sphere}>
                          {sphere}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={cityFilter} onValueChange={handleCityChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Ville" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes les villes</SelectItem>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={roleFilter} onValueChange={handleRoleChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Rôle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les rôles</SelectItem>
                      <SelectItem value="admin">Administrateur</SelectItem>
                      <SelectItem value="member">Membre</SelectItem>
                      <SelectItem value="host">Hôte</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {activeFiltersCount > 0 && (
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-sm text-muted-foreground mr-2">Filtres actifs:</span>
                    {businessAreaFilter !== 'all' && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        {businessAreaFilter}
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => setBusinessAreaFilter('all')}
                        />
                      </Badge>
                    )}
                    {sphereFilter !== 'all' && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        {sphereFilter}
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => setSphereFilter('all')}
                        />
                      </Badge>
                    )}
                    {cityFilter !== 'all' && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        {cityFilter}
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => setCityFilter('all')}
                        />
                      </Badge>
                    )}
                    {roleFilter !== 'all' && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        {roleFilter === 'admin' ? 'Administrateur' : roleFilter === 'host' ? 'Hôte' : 'Membre'}
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => setRoleFilter('all')}
                        />
                      </Badge>
                    )}
                    {searchTerm && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        Recherche: "{searchTerm}"
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => setSearchTerm('')}
                        />
                      </Badge>
                    )}
                  </div>
                  <button 
                    onClick={clearFilters}
                    className="text-sm text-muted-foreground hover:text-foreground underline"
                  >
                    Effacer tous les filtres
                  </button>
                </div>
              )}

              <div className="mt-2">
                <p className="text-sm text-muted-foreground">
                  {filteredMembers.length} membre{filteredMembers.length !== 1 ? 's' : ''} trouvé{filteredMembers.length !== 1 ? 's' : ''}
                </p>
              </div>

              <MembersList members={filteredMembers} loading={loading} />
            </CardContent>
          </Card>
        </TabsContent>
        
        {isAdmin && (
          <TabsContent value="import">
            <Card>
              <CardHeader>
                <CardTitle>Importer des membres</CardTitle>
                <CardDescription>
                  Importez des membres depuis un fichier CSV pour mettre à jour l'annuaire.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <MembersImport onImportComplete={handleImportComplete} />
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
};

export default MembersPage;
