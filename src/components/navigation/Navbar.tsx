
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Logo from '@/components/shared/Logo';
import { Button } from '@/components/ui/button';
import {
  Menu,
  X,
  User,
  LogOut,
  Calendar,
  MapPin,
  Users,
  Home,
} from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <nav className="bg-white shadow-sm relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            <Link to="/" className="text-gray-700 hover:text-breizhteam-orange px-3 py-2 rounded-md text-sm font-medium">
              Accueil
            </Link>
            <Link to="/events" className="text-gray-700 hover:text-breizhteam-orange px-3 py-2 rounded-md text-sm font-medium">
              Événements
            </Link>
            <Link to="/venues" className="text-gray-700 hover:text-breizhteam-orange px-3 py-2 rounded-md text-sm font-medium">
              Lieux
            </Link>
            <Link to="/members" className="text-gray-700 hover:text-breizhteam-orange px-3 py-2 rounded-md text-sm font-medium">
              Membres
            </Link>

            {user ? (
              <div className="flex items-center space-x-2">
                <Button variant="ghost" onClick={() => navigate('/dashboard')}>
                  <User className="mr-2 h-4 w-4" />
                  Mon Espace
                </Button>
                <Button variant="outline" onClick={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Déconnexion
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Button variant="outline" onClick={() => navigate('/login')}>
                  Connexion
                </Button>
                <Button onClick={() => navigate('/register')} className="bg-breizhteam-orange hover:bg-opacity-90">
                  Adhérer
                </Button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-breizhteam-orange hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-breizhteam-orange"
              aria-controls="mobile-menu"
              aria-expanded="false"
              onClick={toggleMenu}
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-breizhteam-orange block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              <Home className="inline-block mr-2 h-5 w-5" />
              Accueil
            </Link>
            <Link 
              to="/events" 
              className="text-gray-700 hover:text-breizhteam-orange block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              <Calendar className="inline-block mr-2 h-5 w-5" />
              Événements
            </Link>
            <Link 
              to="/venues" 
              className="text-gray-700 hover:text-breizhteam-orange block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              <MapPin className="inline-block mr-2 h-5 w-5" />
              Lieux
            </Link>
            <Link 
              to="/members" 
              className="text-gray-700 hover:text-breizhteam-orange block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              <Users className="inline-block mr-2 h-5 w-5" />
              Membres
            </Link>

            {user ? (
              <>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start" 
                  onClick={() => {
                    navigate('/dashboard');
                    setIsMenuOpen(false);
                  }}
                >
                  <User className="mr-2 h-5 w-5" />
                  Mon Espace
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  onClick={() => {
                    handleSignOut();
                    setIsMenuOpen(false);
                  }}
                >
                  <LogOut className="mr-2 h-5 w-5" />
                  Déconnexion
                </Button>
              </>
            ) : (
              <>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  onClick={() => {
                    navigate('/login');
                    setIsMenuOpen(false);
                  }}
                >
                  Connexion
                </Button>
                <Button 
                  className="w-full justify-start bg-breizhteam-orange hover:bg-opacity-90" 
                  onClick={() => {
                    navigate('/register');
                    setIsMenuOpen(false);
                  }}
                >
                  Adhérer
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
