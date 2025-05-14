
import React from 'react';
import { Input } from '@/components/ui/input';

interface SearchFilterProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

const SearchFilter: React.FC<SearchFilterProps> = ({
  searchTerm,
  setSearchTerm,
}) => {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <Input
      placeholder="Rechercher un membre, une entreprise, une description..."
      value={searchTerm}
      onChange={handleSearchChange}
      className="w-full"
    />
  );
};

export default SearchFilter;
