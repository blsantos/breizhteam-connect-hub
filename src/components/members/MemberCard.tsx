
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import MemberProfile from './MemberProfile';
import MemberContactInfo from './MemberContactInfo';
import MemberSocialLinks from './MemberSocialLinks';

interface MemberCardProps {
  member: {
    id: string;
    full_name: string;
    company?: string;
    position?: string;
    business_area?: string;
    professional_sphere?: string;
    phone?: string;
    email?: string;
    bio?: string;
    website?: string;
    linkedin_url?: string;
    twitter_url?: string;
    facebook_url?: string;
    instagram_url?: string;
    profile_image_url?: string;
    city?: string;
    address?: string;
    member_type?: string;
    role?: string;
  };
}

const MemberCard: React.FC<MemberCardProps> = ({ member }) => {
  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <CardContent className="p-4 flex flex-col h-full">
        <MemberProfile 
          full_name={member.full_name}
          position={member.position}
          company={member.company}
          business_area={member.business_area}
          professional_sphere={member.professional_sphere}
          member_type={member.member_type}
          role={member.role}
          profile_image_url={member.profile_image_url}
        />

        {member.bio && (
          <div className="mt-3 text-sm flex-grow">
            <p className="line-clamp-3">{member.bio}</p>
          </div>
        )}

        <MemberContactInfo 
          city={member.city}
          phone={member.phone}
          email={member.email}
        />

        <MemberSocialLinks 
          website={member.website}
          linkedin_url={member.linkedin_url}
          twitter_url={member.twitter_url}
          facebook_url={member.facebook_url}
          instagram_url={member.instagram_url}
        />
      </CardContent>
    </Card>
  );
};

export default MemberCard;
