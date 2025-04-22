
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { AlertCircle, Loader2 } from 'lucide-react';
import { FaGoogle, FaFacebook, FaLinkedin } from "react-icons/fa";
import { Provider } from '@supabase/supabase-js';
import { Alert, AlertDescription } from '@/components/ui/alert';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { signIn, signInWithOAuth } = useAuth();
  const navigate = useNavigate();
  const { toast: uiToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    if (!email || !password) {
      setError("Veuillez remplir tous les champs");
      setIsLoading(false);
      return;
    }

    try {
      console.log('Tentative de connexion avec:', { email, password });
      const { error: signInError } = await signIn(email, password);
      
      if (signInError) {
        console.error('Erreur de connexion:', signInError);
        throw signInError;
      }
      
      toast.success('Connexion réussie');
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Login error:', error);
      
      // Message d'erreur plus convivial en français
      let errorMessage = 'Identifiants invalides. Veuillez réessayer.';
      if (error.message && error.message.includes('Invalid login credentials')) {
        errorMessage = 'Email ou mot de passe incorrect.';
      }
      
      setError(errorMessage);
      
      uiToast({
        title: 'Erreur de connexion',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider: Provider) => {
    try {
      await signInWithOAuth(provider, {
        redirectTo: `${window.location.origin}/dashboard`,
      });
    } catch (error: any) {
      console.error(`Social login error with ${provider}:`, error);
      setError(`Erreur lors de la connexion avec ${provider}.`);
      uiToast({
        title: 'Erreur de connexion',
        description: error.message || `Erreur lors de la connexion avec ${provider}.`,
        variant: 'destructive',
      });
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        Connexion
      </h2>
      
      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="votre@email.com"
            required
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Mot de passe</Label>
            <Link to="/forgot-password" className="text-xs text-breizhteam-orange hover:underline">
              Mot de passe oublié ?
            </Link>
          </div>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>
        <Button 
          type="submit" 
          className="w-full bg-breizhteam-orange hover:bg-opacity-90 text-white" 
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Connexion en cours...
            </>
          ) : 'Se connecter'}
        </Button>
      </form>

      <div className="relative my-6">
        <Separator />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-sm text-gray-500">
          Ou connectez-vous avec
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Button 
          variant="outline" 
          className="flex justify-center items-center" 
          onClick={() => handleSocialLogin('facebook')}
        >
          <FaFacebook className="text-[#1877F2]" />
          <span className="sr-only">Facebook</span>
        </Button>
        <Button 
          variant="outline" 
          className="flex justify-center items-center" 
          onClick={() => handleSocialLogin('google')}
        >
          <FaGoogle className="text-[#DB4437]" />
          <span className="sr-only">Google</span>
        </Button>
        <Button 
          variant="outline" 
          className="flex justify-center items-center" 
          onClick={() => handleSocialLogin('linkedin_oidc')}
        >
          <FaLinkedin className="text-[#0A66C2]" />
          <span className="sr-only">LinkedIn</span>
        </Button>
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Pas encore membre ?{' '}
          <Link to="/register" className="text-breizhteam-orange hover:underline">
            Adhérer à Breizhteam
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
