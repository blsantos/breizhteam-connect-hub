
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

interface FilterBadgeProps {
  label: string;
  onRemove: () => void;
}

const FilterBadge: React.FC<FilterBadgeProps> = ({ label, onRemove }) => {
  return (
    <Badge variant="secondary" className="flex items-center gap-1">
      {label}
      <X 
        className="h-3 w-3 cursor-pointer" 
        onClick={onRemove}
      />
    </Badge>
  );
};

export default FilterBadge;
