import React, { useState, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Camera, Mail, Phone, Globe, Building, MapPin, Briefcase, Save, X, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const ProfilePage: React.FC = () => {
  const { user, profile, updateProfile } = useAuth();
  const { toast: uiToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [showAvatarDialog, setShowAvatarDialog] = useState(false);
  const [formData, setFormData] = useState({
    full_name: profile?.full_name || '',
    company: profile?.company || '',
    business_area: profile?.business_area || '',
    phone: profile?.phone || '',
    bio: profile?.bio || '',
    website: profile?.website || '',
    address: profile?.address || '',
    avatar_url: profile?.avatar_url || '',
  });
  
  const getInitials = () => {
    if (!profile?.full_name) return '?';
    
    const names = profile.full_name.split(' ');
    if (names.length >= 2) {
      return `${names[0][0]}${names[1][0]}`;
    }
    return names[0][0] || '?';
  };
  
  const getBusinessAreaLabel = (area: string) => {
    const areas: Record<string, string> = {
      'consulting': 'Conseil',
      'marketing': 'Marketing',
      'technology': 'Technologie',
      'finance': 'Finance',
      'health': 'Santé',
      'retail': 'Commerce',
      'manufacturing': 'Industrie',
      'education': 'Éducation',
      'other': 'Autre'
    };
    
    return areas[area] || area;
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  
  const handleSelectChange = (value: string, name: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  
  const handleCancel = () => {
    setFormData({
      full_name: profile?.full_name || '',
      company: profile?.company || '',
      business_area: profile?.business_area || '',
      phone: profile?.phone || '',
      bio: profile?.bio || '',
      website: profile?.website || '',
      address: profile?.address || '',
      avatar_url: profile?.avatar_url || '', // Added the missing avatar_url property
    });
    setIsEditing(false);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await updateProfile(formData);
      toast.success('Profil mis à jour avec succès');
      setIsEditing(false);
    } catch (error: any) {
      console.error('Error updating profile:', error);
      uiToast({
        title: 'Erreur lors de la mise à jour',
        description: error.message || 'Une erreur est survenue. Veuillez réessayer.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAvatarClick = () => {
    if (!isEditing) return;
    setShowAvatarDialog(true);
  };

  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !user?.id) {
      console.log("No files selected or user not authenticated");
      return;
    }
    
    const file = files[0];
    const fileSize = file.size / 1024 / 1024; // size in MB
    
    if (fileSize > 5) {
      toast.error('Le fichier est trop volumineux', {
        description: 'La taille maximum autorisée est de 5 MB'
      });
      return;
    }
    
    if (!file.type.startsWith('image/')) {
      toast.error('Format de fichier non supporté', {
        description: 'Veuillez sélectionner une image (JPG, PNG, etc)'
      });
      return;
    }
    
    try {
      setIsUploading(true);
      setError(null);
      
      // Vérifier la session avant l'upload
      if (!user) {
        throw new Error('Vous devez être connecté pour télécharger une image.');
      }
      
      // Import the uploadAvatar function
      const { uploadAvatar } = await import('@/lib/supabase-storage');
      
      console.log("Starting avatar upload for user:", user.id);
      
      // Upload the avatar and get the public URL
      const publicUrl = await uploadAvatar(user.id, file);
      
      console.log("Upload successful, public URL:", publicUrl);
      
      // Update the avatar_url in form data
      setFormData({
        ...formData,
        avatar_url: publicUrl,
      });
      
      // Update the profile with new avatar URL
      await updateProfile({
        ...formData,
        avatar_url: publicUrl,
      });
      
      toast.success('Photo de profil mise à jour');
      setShowAvatarDialog(false);
    } catch (error: any) {
      console.error('Error uploading avatar:', error);
      
      // Message d'erreur plus précis
      let errorMessage = 'Veuillez réessayer plus tard';
      
      if (error.message) {
        errorMessage = error.message;
        toast.error('Erreur lors de l\'upload', {
          description: errorMessage
        });
      } else if (error.statusCode === 413) {
        errorMessage = 'Le fichier est trop volumineux.';
        toast.error('Erreur lors de l\'upload', {
          description: errorMessage
        });
      }
      
      setError(errorMessage);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center">
              <Avatar className="h-16 w-16 mr-4">
                <AvatarImage src={formData.avatar_url} />
                <AvatarFallback className="text-lg">{getInitials()}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">{profile?.full_name || 'Utilisateur'}</h1>
                <p className="text-gray-600">{profile?.company || 'Entreprise'}</p>
                {profile?.business_area && (
                  <span className="inline-block mt-1 text-sm bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                    {getBusinessAreaLabel(profile.business_area)}
                  </span>
                )}
              </div>
            </div>
            <div>
              {!isEditing ? (
                <Button onClick={() => setIsEditing(true)}>
                  Modifier mon profil
                </Button>
              ) : (
                <div className="flex space-x-2">
                  <Button variant="outline" onClick={handleCancel}>
                    <X className="h-4 w-4 mr-2" />
                    Annuler
                  </Button>
                  <Button onClick={handleSubmit} disabled={isLoading}>
                    <Save className="h-4 w-4 mr-2" />
                    {isLoading ? 'Enregistrement...' : 'Enregistrer'}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="profile">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="profile">Mon profil</TabsTrigger>
          <TabsTrigger value="membership">Adhésion</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile" className="mt-6">
          {!isEditing ? (
            <Card>
              <CardHeader>
                <CardTitle>Informations personnelles</CardTitle>
                <CardDescription>
                  Vos informations de profil visibles par les autres membres du réseau
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500 flex items-center">
                      <Mail className="h-4 w-4 mr-2" />
                      Email
                    </p>
                    <p>{user?.email}</p>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500 flex items-center">
                      <Phone className="h-4 w-4 mr-2" />
                      Téléphone
                    </p>
                    <p>{profile?.phone || '—'}</p>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500 flex items-center">
                      <Building className="h-4 w-4 mr-2" />
                      Entreprise
                    </p>
                    <p>{profile?.company || '—'}</p>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500 flex items-center">
                      <Briefcase className="h-4 w-4 mr-2" />
                      Secteur d'activité
                    </p>
                    <p>{profile?.business_area ? getBusinessAreaLabel(profile.business_area) : '—'}</p>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500 flex items-center">
                      <Globe className="h-4 w-4 mr-2" />
                      Site web
                    </p>
                    <p>
                      {profile?.website ? (
                        <a 
                          href={profile.website.startsWith('http') ? profile.website : `https://${profile.website}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-breizhteam-orange hover:underline"
                        >
                          {profile.website}
                        </a>
                      ) : (
                        '—'
                      )}
                    </p>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500 flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      Adresse
                    </p>
                    <p>{profile?.address || '—'}</p>
                  </div>
                </div>
                
                <div className="pt-4 space-y-1">
                  <p className="text-sm text-gray-500">À propos de moi</p>
                  <p className="whitespace-pre-wrap">{profile?.bio || '—'}</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <form onSubmit={handleSubmit}>
              <Card>
                <CardHeader>
                  <CardTitle>Modifier mon profil</CardTitle>
                  <CardDescription>
                    Mettez à jour vos informations personnelles
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col items-center justify-center mb-4">
                    <Avatar 
                      className="h-24 w-24 mb-4 cursor-pointer" 
                      onClick={handleAvatarClick}
                    >
                      <AvatarImage src={formData.avatar_url} />
                      <AvatarFallback className="text-2xl">{getInitials()}</AvatarFallback>
                    </Avatar>
                    <input 
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept="image/*"
                      className="hidden"
                    />
                    <Button 
                      variant="outline" 
                      size="sm" 
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      {isUploading ? 'Chargement...' : 'Changer la photo'}
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="full_name">Nom complet *</Label>
                      <Input
                        id="full_name"
                        name="full_name"
                        value={formData.full_name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="company">Entreprise *</Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="business_area">Secteur d'activité *</Label>
                      <Select 
                        value={formData.business_area}
                        onValueChange={(value) => handleSelectChange(value, 'business_area')}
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
                      <Label htmlFor="website">Site web</Label>
                      <Input
                        id="website"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        placeholder="https://votre-site.com"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="address">Adresse</Label>
                      <Input
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2 pt-4">
                    <Label htmlFor="bio">À propos de moi</Label>
                    <Textarea
                      id="bio"
                      name="bio"
                      value={formData.bio}
                      onChange={handleChange}
                      placeholder="Parlez-nous de vous et de votre entreprise..."
                      rows={4}
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end space-x-2">
                  <Button type="button" variant="outline" onClick={handleCancel}>
                    Annuler
                  </Button>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? 'Enregistrement...' : 'Enregistrer les modifications'}
                  </Button>
                </CardFooter>
              </Card>
            </form>
          )}
        </TabsContent>
        
        <TabsContent value="membership" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Mon adhésion</CardTitle>
              <CardDescription>
                Détails et renouvellement de votre adhésion
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <Check className="h-5 w-5 text-green-500" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-green-700 font-medium">Adhésion active</p>
                    <p className="text-sm text-green-700 mt-1">
                      Votre adhésion est valide jusqu'au 31 décembre 2025
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-medium">Historique des paiements</h3>
                <div className="border rounded-lg overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Type
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Montant
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Statut
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          15/01/2025
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          Adhésion annuelle
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          120,00 €
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            Payé
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              
              <div className="pt-4">
                <Button className="w-full bg-breizhteam-orange hover:bg-opacity-90">
                  Renouveler mon adhésion
                </Button>
                <p className="text-xs text-center text-gray-500 mt-2">
                  Le renouvellement anticipé prolongera votre adhésion d'un an à partir de la date d'expiration actuelle.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <Dialog open={showAvatarDialog} onOpenChange={setShowAvatarDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Changer votre photo de profil</DialogTitle>
            <DialogDescription>
              Sélectionnez une nouvelle image pour votre profil. 
              Format recommandé: carré, max 5 MB.
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex flex-col items-center justify-center space-y-4">
            <Avatar className="h-32 w-32">
              <AvatarImage src={formData.avatar_url} />
              <AvatarFallback className="text-3xl">{getInitials()}</AvatarFallback>
            </Avatar>
            
            <div className="flex flex-col gap-2 w-full">
              <input
                type="file"
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
                id="avatar-upload"
              />
              <Button 
                onClick={() => document.getElementById('avatar-upload')?.click()}
                className="w-full"
                disabled={isUploading}
              >
                <Camera className="h-4 w-4 mr-2" />
                Sélectionner une image
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProfilePage;
