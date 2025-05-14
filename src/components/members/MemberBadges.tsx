
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Shield } from 'lucide-react';

interface MemberBadgesProps {
  businessArea?: string;
  professionalSphere?: string;
  member_type?: string;
  role?: string;
}

export const getRoleBadge = (role?: string) => {
  if (!role) return null;
  
  switch(role) {
    case 'admin':
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Badge variant="default" className="bg-red-600">
                Admin
              </Badge>
            </TooltipTrigger>
            <TooltipContent>
              <p>Staff de Breizhteam</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    case 'host':
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Badge variant="default" className="bg-blue-600">
                Hôte
              </Badge>
            </TooltipTrigger>
            <TooltipContent>
              <p>Partenaire accueillant des événements</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    case 'member':
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Badge variant="default" className="bg-breizhteam-orange">
                Membre
              </Badge>
            </TooltipTrigger>
            <TooltipContent>
              <p>Membre actif</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    default:
      return null;
  }
};

const MemberBadges: React.FC<MemberBadgesProps> = ({ 
  businessArea, 
  professionalSphere, 
  member_type, 
  role 
}) => {
  return (
    <div className="flex flex-wrap gap-1 mt-1">
      {getRoleBadge(role)}
      
      {businessArea && (
        <Badge variant="outline">
          {businessArea}
        </Badge>
      )}
      
      {professionalSphere && professionalSphere !== businessArea && (
        <Badge variant="secondary">
          {professionalSphere}
        </Badge>
      )}
      
      {member_type && !role && (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Badge variant="default" className="bg-breizhteam-orange">
                {member_type}
              </Badge>
            </TooltipTrigger>
            <TooltipContent>
              <p>Type de membre</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </div>
  );
};

export default MemberBadges;
