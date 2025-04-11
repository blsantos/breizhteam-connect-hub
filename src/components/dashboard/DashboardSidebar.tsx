
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Logo from '@/components/shared/Logo';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  Home,
  Users,
  Calendar,
  MapPin,
  User,
  MessageSquare,
  Bell,
  FileText,
  Settings,
  LogOut,
  ShieldCheck,
} from 'lucide-react';

const DashboardSidebar: React.FC = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const isAdmin = profile?.role === 'admin';

  return (
    <Sidebar>
      <div className="p-4">
        <Logo />
      </div>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem active={isActive('/dashboard')}>
                <SidebarMenuButton asChild>
                  <a href="/dashboard">
                    <Home className="h-5 w-5" />
                    <span>Tableau de bord</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem active={isActive('/events')}>
                <SidebarMenuButton asChild>
                  <a href="/events">
                    <Calendar className="h-5 w-5" />
                    <span>Événements</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem active={isActive('/venues')}>
                <SidebarMenuButton asChild>
                  <a href="/venues">
                    <MapPin className="h-5 w-5" />
                    <span>Lieux de rencontre</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem active={isActive('/members')}>
                <SidebarMenuButton asChild>
                  <a href="/members">
                    <Users className="h-5 w-5" />
                    <span>Annuaire</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem active={isActive('/messages')}>
                <SidebarMenuButton asChild>
                  <a href="/messages">
                    <MessageSquare className="h-5 w-5" />
                    <span>Messages</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem active={isActive('/notifications')}>
                <SidebarMenuButton asChild>
                  <a href="/notifications">
                    <Bell className="h-5 w-5" />
                    <span>Notifications</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem active={isActive('/documents')}>
                <SidebarMenuButton asChild>
                  <a href="/documents">
                    <FileText className="h-5 w-5" />
                    <span>Documents</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Mon Compte</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem active={isActive('/profile')}>
                <SidebarMenuButton asChild>
                  <a href="/profile">
                    <User className="h-5 w-5" />
                    <span>Profil</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem active={isActive('/settings')}>
                <SidebarMenuButton asChild>
                  <a href="/settings">
                    <Settings className="h-5 w-5" />
                    <span>Paramètres</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {isAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel>Administration</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem active={isActive('/admin')}>
                  <SidebarMenuButton asChild>
                    <a href="/admin">
                      <ShieldCheck className="h-5 w-5" />
                      <span>Administration</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter>
        <button
          onClick={handleSignOut}
          className="flex items-center px-4 py-2 text-sm w-full text-gray-600 hover:text-breizhteam-orange"
        >
          <LogOut className="h-5 w-5 mr-2" />
          <span>Déconnexion</span>
        </button>
      </SidebarFooter>
    </Sidebar>
  );
};

export default DashboardSidebar;
