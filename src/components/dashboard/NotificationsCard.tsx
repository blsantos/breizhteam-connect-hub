
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, ArrowRight } from 'lucide-react';
import { Notification } from '@/hooks/useDashboardData';

interface NotificationsCardProps {
  notifications: Notification[];
}

const NotificationsCard: React.FC<NotificationsCardProps> = ({ notifications }) => {
  const navigate = useNavigate();
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle>
            <div className="flex items-center">
              <Bell className="h-5 w-5 mr-2 text-breizhteam-orange" />
              Notifications
            </div>
          </CardTitle>
          <CardDescription>
            Restez informé des actualités
          </CardDescription>
        </div>
        <Button variant="ghost" size="sm" onClick={() => navigate('/notifications')}>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        {notifications.length > 0 ? (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`p-3 border rounded-lg hover:bg-gray-50 ${notification.read ? '' : 'border-l-4 border-l-breizhteam-orange'}`}
              >
                <p className="text-sm">{notification.message}</p>
                <p className="text-xs text-gray-500 mt-1">{notification.date}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Bell className="h-10 w-10 mx-auto mb-3 opacity-30" />
            <p>Aucune notification</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default NotificationsCard;
