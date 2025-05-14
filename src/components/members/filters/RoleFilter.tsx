
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface RoleFilterProps {
  roleFilter: string;
  setRoleFilter: (value: string) => void;
}

const RoleFilter: React.FC<RoleFilterProps> = ({
  roleFilter,
  setRoleFilter,
}) => {
  return (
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
  );
};

export default RoleFilter;
