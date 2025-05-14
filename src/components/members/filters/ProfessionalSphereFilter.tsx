
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ProfessionalSphereFilterProps {
  sphereFilter: string;
  setSphereFilter: (value: string) => void;
  professionalSpheres: string[];
}

const ProfessionalSphereFilter: React.FC<ProfessionalSphereFilterProps> = ({
  sphereFilter,
  setSphereFilter,
  professionalSpheres,
}) => {
  return (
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
  );
};

export default ProfessionalSphereFilter;
