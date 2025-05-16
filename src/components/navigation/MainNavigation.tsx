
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
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { Calendar, Home, LogOut, MapPin, Settings, User, Users } from 'lucide-react';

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

  const isAdmin = profile?.role === 'admin';
  const isHost = profile?.role === 'host';

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Logo className="h-10 w-auto" />
            </div>
            <nav className="hidden md:ml-6 md:flex md:space-x-2">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <Link 
                      to="/" 
                      className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/')}`}
                    >
                      <span className="flex items-center">
                        <Home className="h-4 w-4 mr-2" />
                        Accueil
                      </span>
                    </Link>
                  </NavigationMenuItem>

                  {/* Public Navigation */}
                  <NavigationMenuItem>
                    <NavigationMenuTrigger>Explorer</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid grid-cols-1 gap-3 p-4 w-[220px]">
                        <li>
                          <Link to="/members">
                            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                              <div className="flex items-center">
                                <Users className="h-4 w-4 mr-2" />
                                <span>Annuaire des Membres</span>
                              </div>
                            </NavigationMenuLink>
                          </Link>
                        </li>
                        <li>
                          <Link to="/events">
                            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                              <div className="flex items-center">
                                <Calendar className="h-4 w-4 mr-2" />
                                <span>Événements</span>
                              </div>
                            </NavigationMenuLink>
                          </Link>
                        </li>
                        <li>
                          <Link to="/venues">
                            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                              <div className="flex items-center">
                                <MapPin className="h-4 w-4 mr-2" />
                                <span>Lieux</span>
                              </div>
                            </NavigationMenuLink>
                          </Link>
                        </li>
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  {/* Member-specific Navigation */}
                  {user && (
                    <NavigationMenuItem>
                      <NavigationMenuTrigger>Mon Espace</NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="grid grid-cols-1 gap-3 p-4 w-[220px]">
                          <li>
                            <Link to="/profile">
                              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                                <div className="flex items-center">
                                  <User className="h-4 w-4 mr-2" />
                                  <span>Profil</span>
                                </div>
                              </NavigationMenuLink>
                            </Link>
                          </li>
                          <li>
                            <Link to="/dashboard">
                              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                                <div className="flex items-center">
                                  <Home className="h-4 w-4 mr-2" />
                                  <span>Tableau de Bord</span>
                                </div>
                              </NavigationMenuLink>
                            </Link>
                          </li>
                          <li>
                            <Link to="/appointments">
                              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                                <div className="flex items-center">
                                  <Calendar className="h-4 w-4 mr-2" />
                                  <span>Mes Rendez-vous</span>
                                </div>
                              </NavigationMenuLink>
                            </Link>
                          </li>
                        </ul>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  )}

                  {/* Admin-specific Navigation */}
                  {isAdmin && (
                    <NavigationMenuItem>
                      <Link 
                        to="/admin" 
                        className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/admin')}`}
                      >
                        <span className="flex items-center">
                          <span className="mr-2">🛡️</span>
                          Administration
                        </span>
                      </Link>
                    </NavigationMenuItem>
                  )}

                  {/* Host-specific Navigation */}
                  {isHost && (
                    <NavigationMenuItem>
                      <Link 
                        to="/host/dashboard" 
                        className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/host/dashboard')}`}
                      >
                        <span className="flex items-center">
                          <span className="mr-2">🏠</span>
                          Espace Hôte
                        </span>
                      </Link>
                    </NavigationMenuItem>
                  )}
                </NavigationMenuList>
              </NavigationMenu>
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
                    <Home className="mr-2 h-4 w-4" />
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
