
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import MembersImport from '@/components/members/MembersImport';
import MembersList from '@/components/members/MembersList';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MembersFilters from '@/components/members/MembersFilters';
import ActiveFilters from '@/components/members/ActiveFilters';
import { useMembers } from '@/hooks/useMembers';

const MembersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [businessAreaFilter, setBusinessAreaFilter] = useState('all');
  const [sphereFilter, setSphereFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  
  const { profile } = useAuth();
  const isAdmin = profile?.role === 'admin';

  const {
    members,
    loading,
    businessAreas,
    professionalSpheres,
    cities,
    roles,
    fetchMembers,
    updateMember,
    deleteMember
  } = useMembers();

  useEffect(() => {
    fetchMembers();
  }, []);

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
              <MembersFilters 
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                businessAreaFilter={businessAreaFilter}
                setBusinessAreaFilter={setBusinessAreaFilter}
                sphereFilter={sphereFilter}
                setSphereFilter={setSphereFilter}
                cityFilter={cityFilter}
                setCityFilter={setCityFilter}
                roleFilter={roleFilter}
                setRoleFilter={setRoleFilter}
                businessAreas={businessAreas}
                professionalSpheres={professionalSpheres}
                cities={cities}
                clearFilters={clearFilters}
              />
              
              {activeFiltersCount > 0 && (
                <ActiveFilters 
                  businessAreaFilter={businessAreaFilter}
                  sphereFilter={sphereFilter}
                  cityFilter={cityFilter}
                  roleFilter={roleFilter}
                  searchTerm={searchTerm}
                  setBusinessAreaFilter={setBusinessAreaFilter}
                  setSphereFilter={setSphereFilter}
                  setCityFilter={setCityFilter}
                  setRoleFilter={setRoleFilter}
                  setSearchTerm={setSearchTerm}
                  clearFilters={clearFilters}
                  activeFiltersCount={activeFiltersCount}
                />
              )}

              <div className="mt-2">
                <p className="text-sm text-muted-foreground">
                  {filteredMembers.length} membre{filteredMembers.length !== 1 ? 's' : ''} trouvé{filteredMembers.length !== 1 ? 's' : ''}
                </p>
              </div>

              <MembersList 
                members={filteredMembers} 
                loading={loading} 
                onUpdateMember={isAdmin ? updateMember : undefined}
                onDeleteMember={isAdmin ? deleteMember : undefined}
                showActions={isAdmin}
              />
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
