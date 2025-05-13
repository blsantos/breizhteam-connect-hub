
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Logo from '@/components/shared/Logo';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Calendar, Home, LogOut, Settings, User, Users } from 'lucide-react';

const MainNavigation = () => {
  const location = useLocation();
  const { user, profile, signOut } = useAuth();
  
  const isActive = (path: string) => {
    return location.pathname === path ? 'bg-breizhteam-orange text-white' : 'text-gray-700 hover:bg-gray-100';
  };

  // Get user initials for avatar
  const getUserInitials = () => {
    if (!profile?.full_name) return 'BT';
    
    const nameParts = profile.full_name.split(' ');
    if (nameParts.length >= 2) {
      return `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase();
    }
    return nameParts[0].substring(0, 2).toUpperCase();
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Logo className="h-10 w-auto" />
            </div>
            <nav className="hidden md:ml-6 md:flex md:space-x-2">
              <Link 
                to="/" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/')}`}
              >
                <span className="flex items-center">
                  <Home className="h-4 w-4 mr-2" />
                  Accueil
                </span>
              </Link>
              <Link 
                to="/members" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/members')}`}
              >
                <span className="flex items-center">
                  <Users className="h-4 w-4 mr-2" />
                  Gérer Membres
                </span>
              </Link>
              <Link 
                to="/hosts" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/hosts')}`}
              >
                <span className="flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  Gérer Hôtes
                </span>
              </Link>
              <Link 
                to="/appointments" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/appointments')}`}
              >
                <span className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  Gérer Les RDV's
                </span>
              </Link>
              <Link 
                to="/ai" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/ai')}`}
              >
                <span className="flex items-center">
                  <span className="mr-2">🤖</span>
                  Breizhteam A.I.
                </span>
              </Link>
            </nav>
          </div>
          <div className="hidden md:ml-6 md:flex md:items-center">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative rounded-full p-1">
                    <Avatar>
                      <AvatarImage src={profile?.avatar_url || undefined} />
                      <AvatarFallback className="bg-breizhteam-orange text-white">
                        {getUserInitials()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Mon compte</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => window.location.href = '/profile'}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profil</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => window.location.href = '/dashboard'}>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Tableau de bord</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => signOut()}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Déconnexion</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex space-x-2">
                <Button variant="ghost" onClick={() => window.location.href = '/login'}>
                  Connexion
                </Button>
                <Button onClick={() => window.location.href = '/register'}>
                  S'inscrire
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default MainNavigation;
