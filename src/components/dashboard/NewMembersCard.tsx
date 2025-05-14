
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, ArrowRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Member } from '@/hooks/useDashboardData';
import { getInitials, getBusinessAreaLabel } from '@/utils/memberUtils';

interface NewMembersCardProps {
  members: Member[];
}

const NewMembersCard: React.FC<NewMembersCardProps> = ({ members }) => {
  const navigate = useNavigate();
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle>
            <div className="flex items-center">
              <Users className="h-5 w-5 mr-2 text-breizhteam-orange" />
              Nouveaux membres
            </div>
          </CardTitle>
          <CardDescription>
            Les derniers entrepreneurs à rejoindre le réseau
          </CardDescription>
        </div>
        <Button variant="ghost" size="sm" onClick={() => navigate('/members')}>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {members.map((member) => (
            <div key={member.id} className="flex items-center p-3 border rounded-lg hover:bg-gray-50">
              <Avatar className="h-10 w-10 mr-3">
                <AvatarImage src={member.avatar_url || undefined} />
                <AvatarFallback>{getInitials(member.full_name)}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-medium">{member.full_name}</h3>
                <p className="text-sm text-gray-600">{member.company}</p>
                <span className="inline-block mt-1 text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                  {getBusinessAreaLabel(member.business_area)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default NewMembersCard;
