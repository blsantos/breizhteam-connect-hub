
import React from 'react';
import { Building } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import MemberBadges from './MemberBadges';

interface MemberProfileProps {
  full_name: string;
  position?: string;
  company?: string;
  business_area?: string;
  professional_sphere?: string;
  member_type?: string;
  role?: string;
  profile_image_url?: string;
}

const MemberProfile: React.FC<MemberProfileProps> = ({
  full_name,
  position,
  company,
  business_area,
  professional_sphere,
  member_type,
  role,
  profile_image_url
}) => {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <div className="flex items-start space-x-4">
      <Avatar className="h-14 w-14">
        <AvatarImage src={profile_image_url} alt={full_name} />
        <AvatarFallback>{getInitials(full_name)}</AvatarFallback>
      </Avatar>
      <div className="flex-1 space-y-1">
        <h3 className="font-semibold text-lg">{full_name}</h3>
        {position && (
          <p className="text-sm text-muted-foreground">{position}</p>
        )}
        {company && (
          <div className="flex items-center text-sm">
            <Building className="h-3.5 w-3.5 mr-1 text-muted-foreground" />
            <span>{company}</span>
          </div>
        )}
        <MemberBadges 
          businessArea={business_area} 
          professionalSphere={professional_sphere}
          member_type={member_type}
          role={role}
        />
      </div>
    </div>
  );
};

export default MemberProfile;
