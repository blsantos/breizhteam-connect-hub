
import React from 'react';
import FilterBadge from './filters/FilterBadge';

interface ActiveFiltersProps {
  businessAreaFilter: string;
  sphereFilter: string;
  cityFilter: string;
  roleFilter: string;
  searchTerm: string;
  setBusinessAreaFilter: (value: string) => void;
  setSphereFilter: (value: string) => void;
  setCityFilter: (value: string) => void;
  setRoleFilter: (value: string) => void;
  setSearchTerm: (value: string) => void;
  clearFilters: () => void;
  activeFiltersCount: number;
}

const ActiveFilters: React.FC<ActiveFiltersProps> = ({
  businessAreaFilter,
  sphereFilter,
  cityFilter,
  roleFilter,
  searchTerm,
  setBusinessAreaFilter,
  setSphereFilter,
  setCityFilter,
  setRoleFilter,
  setSearchTerm,
  clearFilters,
  activeFiltersCount
}) => {
  if (activeFiltersCount === 0) return null;
  
  const getRoleDisplayName = (role: string): string => {
    switch(role) {
      case 'admin': return 'Administrateur';
      case 'host': return 'Hôte';
      case 'member': return 'Membre';
      default: return role;
    }
  };
  
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm text-muted-foreground mr-2">Filtres actifs:</span>
        {businessAreaFilter !== 'all' && (
          <FilterBadge 
            label={businessAreaFilter}
            onRemove={() => setBusinessAreaFilter('all')}
          />
        )}
        {sphereFilter !== 'all' && (
          <FilterBadge 
            label={sphereFilter}
            onRemove={() => setSphereFilter('all')}
          />
        )}
        {cityFilter !== 'all' && (
          <FilterBadge 
            label={cityFilter}
            onRemove={() => setCityFilter('all')}
          />
        )}
        {roleFilter !== 'all' && (
          <FilterBadge 
            label={getRoleDisplayName(roleFilter)}
            onRemove={() => setRoleFilter('all')}
          />
        )}
        {searchTerm && (
          <FilterBadge 
            label={`Recherche: "${searchTerm}"`}
            onRemove={() => setSearchTerm('')}
          />
        )}
      </div>
      <button 
        onClick={clearFilters}
        className="text-sm text-muted-foreground hover:text-foreground underline"
      >
        Effacer tous les filtres
      </button>
    </div>
  );
};

export default ActiveFilters;
