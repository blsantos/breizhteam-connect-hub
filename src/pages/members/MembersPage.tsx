
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import MembersImport from '@/components/members/MembersImport';
import MembersList from '@/components/members/MembersList';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const MembersPage: React.FC = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [businessAreaFilter, setBusinessAreaFilter] = useState('all');
  const [businessAreas, setBusinessAreas] = useState<string[]>([]);
  const { profile } = useAuth();
  const isAdmin = profile?.role === 'admin';

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('members')
        .select('*')
        .order('full_name', { ascending: true });

      if (error) {
        throw error;
      }

      if (data) {
        setMembers(data);
        
        // Extract unique business areas for filter
        const areas = [...new Set(data.map(member => member.business_area).filter(Boolean))];
        setBusinessAreas(areas);
      }
    } catch (error) {
      console.error('Error fetching members:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         member.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.business_area?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBusinessArea = businessAreaFilter === 'all' || 
                               member.business_area === businessAreaFilter;
    
    return matchesSearch && matchesBusinessArea;
  });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleBusinessAreaChange = (value: string) => {
    setBusinessAreaFilter(value);
  };

  const handleImportComplete = () => {
    fetchMembers();
  };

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
              <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
                <div className="flex-1">
                  <Input
                    placeholder="Rechercher un membre, une entreprise..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                  />
                </div>
                <div className="w-full md:w-64">
                  <Select value={businessAreaFilter} onValueChange={handleBusinessAreaChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Secteur d'activité" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les secteurs</SelectItem>
                      {businessAreas.map((area) => (
                        <SelectItem key={area} value={area}>
                          {area}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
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
