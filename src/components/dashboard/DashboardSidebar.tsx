
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Users, 
  Calendar, 
  MapPin, 
  UserPlus, 
  Settings, 
  BarChart3,
  Upload,
  Bot
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem,
  SidebarHeader 
} from '@/components/ui/sidebar';
import Logo from '@/components/shared/Logo';

const DashboardSidebar: React.FC = () => {
  const location = useLocation();
  const { profile } = useAuth();
  const isAdmin = profile?.role === 'admin';
  const isHost = profile?.role === 'host';

  const memberMenuItems = [
    { title: 'Tableau de bord', url: '/dashboard', icon: Home },
    { title: 'Mon profil', url: '/profile', icon: UserPlus },
    { title: 'Membres', url: '/members', icon: Users },
    { title: 'Événements', url: '/events', icon: Calendar },
    { title: 'Lieux', url: '/venues', icon: MapPin },
    { title: 'Rendez-vous', url: '/appointments', icon: Calendar },
    { title: 'BreizhteamAI', url: '/ai', icon: Bot },
  ];

  const adminMenuItems = [
    { title: 'Tableau de bord', url: '/admin', icon: BarChart3 },
    { title: 'Gestion membres', url: '/admin/members', icon: Users },
    { title: 'Import membres', url: '/admin/import', icon: Upload },
    { title: 'Paramètres', url: '/admin/settings', icon: Settings },
  ];

  const hostMenuItems = [
    { title: 'Tableau de bord', url: '/host/dashboard', icon: Home },
    { title: 'Mes lieux', url: '/host/venues', icon: MapPin },
    { title: 'Rendez-vous', url: '/host/appointments', icon: Calendar },
  ];

  const getMenuItems = () => {
    if (isAdmin) return adminMenuItems;
    if (isHost) return hostMenuItems;
    return memberMenuItems;
  };

  const isActive = (url: string) => {
    if (url === '/dashboard' || url === '/admin' || url === '/host/dashboard') {
      return location.pathname === url;
    }
    return location.pathname.startsWith(url);
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Logo size="medium" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            {isAdmin ? 'Administration' : isHost ? 'Espace Hôte' : 'Navigation'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {getMenuItems().map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <Link to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export default DashboardSidebar;
