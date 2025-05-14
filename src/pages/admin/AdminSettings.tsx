
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Settings, Key, Shield, Globe } from 'lucide-react';

const AdminSettings: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Paramètres</h1>
      
      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">Général</TabsTrigger>
          <TabsTrigger value="security">Sécurité</TabsTrigger>
          <TabsTrigger value="api">API</TabsTrigger>
        </TabsList>
        
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>Paramètres généraux</CardTitle>
              <CardDescription>
                Configuration générale de l'application
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="site-name">Nom du site</Label>
                  <Input id="site-name" defaultValue="Breizhteam" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="site-url">URL du site</Label>
                  <Input id="site-url" defaultValue="https://breizhteam.bzh" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="site-description">Description</Label>
                <Input id="site-description" defaultValue="Breizhteam Connections" />
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch id="maintenance-mode" />
                <Label htmlFor="maintenance-mode">Mode maintenance</Label>
              </div>
              
              <Button>Enregistrer les modifications</Button>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Paramètres de sécurité</CardTitle>
              <CardDescription>
                Gestion des accès et des rôles utilisateurs
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium">Vérification des emails</h3>
                    <p className="text-sm text-muted-foreground">Exiger la vérification de l'email lors de l'inscription</p>
                  </div>
                  <Switch id="verify-email" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium">Auto-approbation des membres</h3>
                    <p className="text-sm text-muted-foreground">Approuver automatiquement les nouveaux membres</p>
                  </div>
                  <Switch id="auto-approve" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium">Authentification 2FA</h3>
                    <p className="text-sm text-muted-foreground">Activer l'authentification à deux facteurs</p>
                  </div>
                  <Switch id="two-factor" />
                </div>
              </div>
              
              <Button>Enregistrer les modifications</Button>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="api">
          <Card>
            <CardHeader>
              <CardTitle>Paramètres API</CardTitle>
              <CardDescription>
                Gestion des clés API et des webhooks
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="api-key">Clé API (ne partagez jamais cette information)</Label>
                <div className="flex">
                  <Input id="api-key" type="password" defaultValue="sk_test_example_key_never_share" className="flex-1" />
                  <Button variant="outline" className="ml-2">Afficher</Button>
                  <Button variant="outline" className="ml-2">Régénérer</Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="webhook-url">URL de webhook</Label>
                <Input id="webhook-url" defaultValue="https://example.com/webhook" />
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch id="api-enabled" />
                <Label htmlFor="api-enabled">API activée</Label>
              </div>
              
              <Button>Enregistrer les modifications</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminSettings;
