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
  UserCog,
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
  const isHost = profile?.role === 'host';

  return (
    <Sidebar>
      <div className="p-4">
        <Logo />
      </div>
      <SidebarContent>
        {isAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel>Administration</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a href="/admin" data-active={isActive('/admin')}>
                      <ShieldCheck className="h-5 w-5" />
                      <span>Tableau de bord Admin</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a href="/admin/members" data-active={isActive('/admin/members')}>
                      <Users className="h-5 w-5" />
                      <span>Gestion des Membres</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a href="/admin/hosts" data-active={isActive('/admin/hosts')}>
                      <UserCog className="h-5 w-5" />
                      <span>Gestion des Hôtes</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a href="/admin/settings" data-active={isActive('/admin/settings')}>
                      <Settings className="h-5 w-5" />
                      <span>Paramètres Admin</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {isHost && (
          <SidebarGroup>
            <SidebarGroupLabel>Espace Hôte</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a href="/host/dashboard" data-active={isActive('/host/dashboard')}>
                      <Home className="h-5 w-5" />
                      <span>Tableau de bord Hôte</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a href="/host/venues" data-active={isActive('/host/venues')}>
                      <MapPin className="h-5 w-5" />
                      <span>Mes Lieux</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a href="/host/appointments" data-active={isActive('/host/appointments')}>
                      <Calendar className="h-5 w-5" />
                      <span>Mes Rendez-vous</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Common Navigation Group - Keep this simple as main navigation will be in the top bar */}
        {!isAdmin && !isHost && (
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a href="/dashboard" data-active={isActive('/dashboard')}>
                      <Home className="h-5 w-5" />
                      <span>Tableau de bord</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        <SidebarGroup>
          <SidebarGroupLabel>Mon Compte</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/profile" data-active={isActive('/profile')}>
                    <User className="h-5 w-5" />
                    <span>Profil</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/settings" data-active={isActive('/settings')}>
                    <Settings className="h-5 w-5" />
                    <span>Paramètres</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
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
