
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface CityFilterProps {
  cityFilter: string;
  setCityFilter: (value: string) => void;
  cities: string[];
}

const CityFilter: React.FC<CityFilterProps> = ({
  cityFilter,
  setCityFilter,
  cities,
}) => {
  return (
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
  );
};

export default CityFilter;
