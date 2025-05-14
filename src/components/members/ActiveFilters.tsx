
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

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
  
  return (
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
  );
};

export default ActiveFilters;
