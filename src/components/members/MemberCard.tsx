
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Building, Phone, Mail, ExternalLink, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

interface MemberCardProps {
  member: {
    id: string;
    full_name: string;
    company?: string;
    position?: string;
    business_area?: string;
    phone?: string;
    email?: string;
    bio?: string;
    website?: string;
    linkedin_url?: string;
    twitter_url?: string;
    facebook_url?: string;
    instagram_url?: string;
    profile_image_url?: string;
  };
}

const MemberCard: React.FC<MemberCardProps> = ({ member }) => {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        <div className="flex items-start space-x-4">
          <Avatar className="h-14 w-14">
            <AvatarImage src={member.profile_image_url} alt={member.full_name} />
            <AvatarFallback>{getInitials(member.full_name)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <h3 className="font-semibold text-lg">{member.full_name}</h3>
            {member.position && (
              <p className="text-sm text-muted-foreground">{member.position}</p>
            )}
            {member.company && (
              <div className="flex items-center text-sm">
                <Building className="h-3.5 w-3.5 mr-1 text-muted-foreground" />
                <span>{member.company}</span>
              </div>
            )}
            {member.business_area && (
              <Badge variant="outline" className="mt-1">
                {member.business_area}
              </Badge>
            )}
          </div>
        </div>

        {member.bio && (
          <div className="mt-3 text-sm">
            <p className="line-clamp-3">{member.bio}</p>
          </div>
        )}

        <div className="mt-4 grid gap-2">
          {member.phone && (
            <div className="flex items-center text-sm">
              <Phone className="h-3.5 w-3.5 mr-2 text-muted-foreground" />
              <a href={`tel:${member.phone}`} className="hover:underline">{member.phone}</a>
            </div>
          )}
          {member.email && (
            <div className="flex items-center text-sm">
              <Mail className="h-3.5 w-3.5 mr-2 text-muted-foreground" />
              <a href={`mailto:${member.email}`} className="hover:underline">{member.email}</a>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {member.website && (
            <a href={member.website} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                <ExternalLink className="h-3.5 w-3.5 mr-1" />
                Site web
              </Button>
            </a>
          )}
          {member.linkedin_url && (
            <a href={member.linkedin_url} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                <Linkedin className="h-3.5 w-3.5" />
              </Button>
            </a>
          )}
          {member.twitter_url && (
            <a href={member.twitter_url} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                <Twitter className="h-3.5 w-3.5" />
              </Button>
            </a>
          )}
          {member.facebook_url && (
            <a href={member.facebook_url} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                <Facebook className="h-3.5 w-3.5" />
              </Button>
            </a>
          )}
          {member.instagram_url && (
            <a href={member.instagram_url} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                <Instagram className="h-3.5 w-3.5" />
              </Button>
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default MemberCard;
