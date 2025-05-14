
import React from 'react';
import { Button } from '@/components/ui/button';
import { ExternalLink, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

interface MemberSocialLinksProps {
  website?: string;
  linkedin_url?: string;
  twitter_url?: string;
  facebook_url?: string;
  instagram_url?: string;
}

const MemberSocialLinks: React.FC<MemberSocialLinksProps> = ({
  website,
  linkedin_url,
  twitter_url,
  facebook_url,
  instagram_url
}) => {
  if (!website && !linkedin_url && !twitter_url && !facebook_url && !instagram_url) return null;
  
  const formatUrl = (url: string) => {
    return url.startsWith('http') ? url : `https://${url}`;
  };

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {website && (
        <a href={formatUrl(website)} target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="sm">
            <ExternalLink className="h-3.5 w-3.5 mr-1" />
            Site web
          </Button>
        </a>
      )}
      {linkedin_url && (
        <a href={formatUrl(linkedin_url)} target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="sm">
            <Linkedin className="h-3.5 w-3.5" />
          </Button>
        </a>
      )}
      {twitter_url && (
        <a href={formatUrl(twitter_url)} target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="sm">
            <Twitter className="h-3.5 w-3.5" />
          </Button>
        </a>
      )}
      {facebook_url && (
        <a href={formatUrl(facebook_url)} target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="sm">
            <Facebook className="h-3.5 w-3.5" />
          </Button>
        </a>
      )}
      {instagram_url && (
        <a href={formatUrl(instagram_url)} target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="sm">
            <Instagram className="h-3.5 w-3.5" />
          </Button>
        </a>
      )}
    </div>
  );
};

export default MemberSocialLinks;
