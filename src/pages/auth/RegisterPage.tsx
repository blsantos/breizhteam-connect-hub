
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { useToast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Card,
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';

const RegisterPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    company: '',
    businessArea: '',
    phone: '',
    bio: '',
    website: '',
    acceptTerms: false,
  });
  
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const { toast: uiToast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleSelectChange = (value: string, name: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleNextStep = () => {
    if (step === 1) {
      // Validate step 1
      if (!formData.email || !formData.password || !formData.confirmPassword) {
        uiToast({
          title: 'Champs requis',
          description: 'Veuillez remplir tous les champs obligatoires.',
          variant: 'destructive',
        });
        return;
      }
      
      if (formData.password !== formData.confirmPassword) {
        uiToast({
          title: 'Erreur de mot de passe',
          description: 'Les mots de passe ne correspondent pas.',
          variant: 'destructive',
        });
        return;
      }
      
      if (formData.password.length < 6) {
        uiToast({
          title: 'Mot de passe trop court',
          description: 'Le mot de passe doit contenir au moins 6 caractères.',
          variant: 'destructive',
        });
        return;
      }
    }
    
    if (step === 2) {
      // Validate step 2
      if (!formData.fullName || !formData.company || !formData.businessArea) {
        uiToast({
          title: 'Champs requis',
          description: 'Veuillez remplir tous les champs obligatoires.',
          variant: 'destructive',
        });
        return;
      }
    }
    
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.acceptTerms) {
      uiToast({
        title: 'Conditions d\'utilisation',
        description: 'Vous devez accepter les conditions d\'utilisation pour continuer.',
        variant: 'destructive',
      });
      return;
    }
    
    setIsLoading(true);

    try {
      await signUp(formData.email, formData.password, {
        fullName: formData.fullName,
        company: formData.company,
        businessArea: formData.businessArea,
        phone: formData.phone,
        bio: formData.bio,
        website: formData.website,
      });
      
      toast.success('Inscription réussie! Votre demande est en cours de validation.');
      navigate('/login');
    } catch (error: any) {
      console.error('Registration error:', error);
      uiToast({
        title: 'Erreur d\'inscription',
        description: error.message || 'Une erreur est survenue lors de l\'inscription.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Render form based on current step
  const renderForm = () => {
    switch (step) {
      case 1:
        return (
          <>
            <CardHeader>
              <CardTitle>Créer un compte</CardTitle>
              <CardDescription>
                Étape 1 sur 3 : Informations de connexion
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="votre@email.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe *</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmer le mot de passe *</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div></div>
              <Button onClick={handleNextStep}>
                Suivant
              </Button>
            </CardFooter>
          </>
        );
      case 2:
        return (
          <>
            <CardHeader>
              <CardTitle>Informations personnelles</CardTitle>
              <CardDescription>
                Étape 2 sur 3 : Votre profil
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Nom complet *</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Jean Dupont"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Entreprise *</Label>
                <Input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Votre entreprise"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="businessArea">Secteur d'activité *</Label>
                <Select 
                  value={formData.businessArea}
                  onValueChange={(value) => handleSelectChange(value, 'businessArea')}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez votre secteur" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="consulting">Conseil</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="technology">Technologie</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="health">Santé</SelectItem>
                    <SelectItem value="retail">Commerce</SelectItem>
                    <SelectItem value="manufacturing">Industrie</SelectItem>
                    <SelectItem value="education">Éducation</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+33 6 12 34 56 78"
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={handlePrevStep}>
                Précédent
              </Button>
              <Button onClick={handleNextStep}>
                Suivant
              </Button>
            </CardFooter>
          </>
        );
      case 3:
        return (
          <>
            <CardHeader>
              <CardTitle>Informations supplémentaires</CardTitle>
              <CardDescription>
                Étape 3 sur 3 : Finalisation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="bio">Présentation</Label>
                <Textarea
                  id="bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Parlez-nous de vous et de votre entreprise..."
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Site web</Label>
                <Input
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="https://votre-site.com"
                />
              </div>
              <div className="flex items-center space-x-2 mt-6">
                <input
                  type="checkbox"
                  id="acceptTerms"
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={(e) => setFormData({...formData, acceptTerms: e.target.checked})}
                  className="h-4 w-4 rounded border-gray-300 text-breizhteam-orange focus:ring-breizhteam-orange"
                />
                <Label htmlFor="acceptTerms" className="text-sm">
                  J'accepte les <a href="#" className="text-breizhteam-orange hover:underline">conditions d'utilisation</a> et la <a href="#" className="text-breizhteam-orange hover:underline">politique de confidentialité</a>.
                </Label>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={handlePrevStep}>
                Précédent
              </Button>
              <Button onClick={handleSubmit} className="bg-breizhteam-orange hover:bg-opacity-90" disabled={isLoading}>
                {isLoading ? 'Inscription en cours...' : 'S\'inscrire'}
              </Button>
            </CardFooter>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <Card className="border-0 shadow-none">
        {renderForm()}
      </Card>
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Déjà membre ?{' '}
          <Link to="/login" className="text-breizhteam-orange hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
