
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Profile } from '@/types/auth';

interface WelcomeCardProps {
  profile: Profile | null;
}

const WelcomeCard: React.FC<WelcomeCardProps> = ({ profile }) => {
  const navigate = useNavigate();
  
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold">Bonjour, {profile?.full_name || 'membre'} 👋</h1>
            <p className="text-gray-600">
              Bienvenue dans votre espace membre Breizhteam Connections
            </p>
          </div>
          <div className="flex space-x-3">
            <Button onClick={() => navigate('/profile')}>
              Mon profil
            </Button>
            <Button variant="outline" onClick={() => navigate('/events')}>
              Voir les événements
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WelcomeCard;
