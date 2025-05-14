
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface BusinessAreaFilterProps {
  businessAreaFilter: string;
  setBusinessAreaFilter: (value: string) => void;
  businessAreas: string[];
}

const BusinessAreaFilter: React.FC<BusinessAreaFilterProps> = ({
  businessAreaFilter,
  setBusinessAreaFilter,
  businessAreas,
}) => {
  return (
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
  );
};

export default BusinessAreaFilter;
