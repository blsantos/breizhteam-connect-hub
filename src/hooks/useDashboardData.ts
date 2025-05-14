
import { useState, useEffect } from 'react';

export type Event = {
  id: number;
  title: string;
  date: string;
  location: string;
  attending: boolean;
};

export type Member = {
  id: number;
  full_name: string;
  company: string;
  business_area: string;
  avatar_url: string | null;
};

export type Notification = {
  id: number;
  type: string;
  message: string;
  date: string;
  read: boolean;
};

export const useDashboardData = () => {
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [recentMembers, setRecentMembers] = useState<Member[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // These would be real Supabase queries in the final implementation
        // For now, using mock data
        
        // Mock upcoming events
        const mockEvents = [
          {
            id: 1,
            title: "Apéro Business",
            date: "25 Avril 2025",
            location: "Le Café des Entrepreneurs, Rennes",
            attending: true
          },
          {
            id: 2,
            title: "Workshop Marketing Digital",
            date: "10 Mai 2025",
            location: "Espace Coworking, Saint-Malo",
            attending: false
          }
        ];
        
        // Mock recent members
        const mockMembers = [
          {
            id: 1,
            full_name: "Sophie Martin",
            company: "Design Studio",
            business_area: "marketing",
            avatar_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
          },
          {
            id: 2,
            full_name: "Marc Dupont",
            company: "Bretagne Tech",
            business_area: "technology",
            avatar_url: null
          },
          {
            id: 3,
            full_name: "Julie Moreau",
            company: "Eco Solutions",
            business_area: "manufacturing",
            avatar_url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
          }
        ];
        
        // Mock notifications
        const mockNotifications = [
          {
            id: 1,
            type: "event",
            message: "Nouvel événement: Apéro Business le 25 Avril",
            date: "il y a 2 jours",
            read: false
          },
          {
            id: 2,
            type: "member",
            message: "Sophie Martin a rejoint le réseau",
            date: "il y a 4 jours",
            read: true
          },
          {
            id: 3,
            type: "message",
            message: "Nouveau message de Thomas Legrand",
            date: "il y a 1 semaine",
            read: false
          }
        ];
        
        setUpcomingEvents(mockEvents);
        setRecentMembers(mockMembers);
        setNotifications(mockNotifications);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);

  return {
    upcomingEvents,
    recentMembers,
    notifications,
    loading
  };
};
