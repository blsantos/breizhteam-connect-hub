
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Building, Phone, Mail, ExternalLink, Linkedin, Twitter, Facebook, Instagram, Shield } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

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
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const getRoleBadge = (role?: string) => {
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

  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <CardContent className="p-4 flex flex-col h-full">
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
            <div className="flex flex-wrap gap-1 mt-1">
              {getRoleBadge(member.role)}
              {member.business_area && (
                <Badge variant="outline">
                  {member.business_area}
                </Badge>
              )}
              {member.professional_sphere && member.professional_sphere !== member.business_area && (
                <Badge variant="secondary">
                  {member.professional_sphere}
                </Badge>
              )}
              {member.member_type && !member.role && (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Badge variant="default" className="bg-breizhteam-orange">
                        {member.member_type}
                      </Badge>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Type de membre</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}
            </div>
          </div>
        </div>

        {member.bio && (
          <div className="mt-3 text-sm flex-grow">
            <p className="line-clamp-3">{member.bio}</p>
          </div>
        )}

        <div className="mt-4 grid gap-2">
          {member.city && (
            <div className="flex items-center text-sm">
              <MapPin className="h-3.5 w-3.5 mr-2 text-muted-foreground" />
              <span>{member.city}</span>
            </div>
          )}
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
            <a href={member.website.startsWith('http') ? member.website : `https://${member.website}`} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                <ExternalLink className="h-3.5 w-3.5 mr-1" />
                Site web
              </Button>
            </a>
          )}
          {member.linkedin_url && (
            <a href={member.linkedin_url.startsWith('http') ? member.linkedin_url : `https://${member.linkedin_url}`} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                <Linkedin className="h-3.5 w-3.5" />
              </Button>
            </a>
          )}
          {member.twitter_url && (
            <a href={member.twitter_url.startsWith('http') ? member.twitter_url : `https://${member.twitter_url}`} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                <Twitter className="h-3.5 w-3.5" />
              </Button>
            </a>
          )}
          {member.facebook_url && (
            <a href={member.facebook_url.startsWith('http') ? member.facebook_url : `https://${member.facebook_url}`} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                <Facebook className="h-3.5 w-3.5" />
              </Button>
            </a>
          )}
          {member.instagram_url && (
            <a href={member.instagram_url.startsWith('http') ? member.instagram_url : `https://${member.instagram_url}`} target="_blank" rel="noopener noreferrer">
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
