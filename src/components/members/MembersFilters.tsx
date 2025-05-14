
import React from 'react';
import SearchFilter from './filters/SearchFilter';
import BusinessAreaFilter from './filters/BusinessAreaFilter';
import ProfessionalSphereFilter from './filters/ProfessionalSphereFilter';
import CityFilter from './filters/CityFilter';
import RoleFilter from './filters/RoleFilter';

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
  return (
    <div className="space-y-4">
      <div className="flex-1">
        <SearchFilter 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <BusinessAreaFilter 
          businessAreaFilter={businessAreaFilter}
          setBusinessAreaFilter={setBusinessAreaFilter}
          businessAreas={businessAreas}
        />
        
        <ProfessionalSphereFilter 
          sphereFilter={sphereFilter}
          setSphereFilter={setSphereFilter}
          professionalSpheres={professionalSpheres}
        />
        
        <CityFilter 
          cityFilter={cityFilter}
          setCityFilter={setCityFilter}
          cities={cities}
        />
        
        <RoleFilter 
          roleFilter={roleFilter}
          setRoleFilter={setRoleFilter}
        />
      </div>
    </div>
  );
};

export default MembersFilters;
