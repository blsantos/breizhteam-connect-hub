
import React from 'react';
import { MapPin, Building, Phone, Mail } from 'lucide-react';

interface MemberContactInfoProps {
  city?: string;
  phone?: string;
  email?: string;
}

const MemberContactInfo: React.FC<MemberContactInfoProps> = ({ city, phone, email }) => {
  if (!city && !phone && !email) return null;
  
  return (
    <div className="mt-4 grid gap-2">
      {city && (
        <div className="flex items-center text-sm">
          <MapPin className="h-3.5 w-3.5 mr-2 text-muted-foreground" />
          <span>{city}</span>
        </div>
      )}
      {phone && (
        <div className="flex items-center text-sm">
          <Phone className="h-3.5 w-3.5 mr-2 text-muted-foreground" />
          <a href={`tel:${phone}`} className="hover:underline">{phone}</a>
        </div>
      )}
      {email && (
        <div className="flex items-center text-sm">
          <Mail className="h-3.5 w-3.5 mr-2 text-muted-foreground" />
          <a href={`mailto:${email}`} className="hover:underline">{email}</a>
        </div>
      )}
    </div>
  );
};

export default MemberContactInfo;
