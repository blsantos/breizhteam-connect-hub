
import React from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

interface MembersFiltersProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  businessAreaFilter: string;
  setBusinessAreaFilter: (value: string) => void;
  sphereFilter: string;
  setSphereFilter: (value: string) => void;
  cityFilter: string;
  setCityFilter: (value: string) => void;
  roleFilter: string;
  setRoleFilter: (value: string) => void;
  businessAreas: string[];
  professionalSpheres: string[];
  cities: string[];
  clearFilters: () => void;
}

const MembersFilters: React.FC<MembersFiltersProps> = ({
  searchTerm,
  setSearchTerm,
  businessAreaFilter,
  setBusinessAreaFilter,
  sphereFilter,
  setSphereFilter,
  cityFilter,
  setCityFilter,
  roleFilter,
  setRoleFilter,
  businessAreas,
  professionalSpheres,
  cities,
  clearFilters
}) => {
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="space-y-4">
      <div className="flex-1">
        <Input
          placeholder="Rechercher un membre, une entreprise, une description..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full"
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Select value={businessAreaFilter} onValueChange={setBusinessAreaFilter}>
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
        
        <Select value={sphereFilter} onValueChange={setSphereFilter}>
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
        
        <Select value={cityFilter} onValueChange={setCityFilter}>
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
        
        <Select value={roleFilter} onValueChange={setRoleFilter}>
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
  );
};

export default MembersFilters;
