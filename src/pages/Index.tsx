
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import BaserowDataExample from '@/components/BaserowDataExample';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';

const Index = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Application Hybride Supabase + Baserow</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cette application utilise Supabase pour l'authentification et le stockage, et Baserow pour les données métier.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Supabase</CardTitle>
              <CardDescription>Authentification et stockage de fichiers</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Supabase est utilisé pour gérer les utilisateurs, leurs profils et le stockage de fichiers comme les avatars.
              </p>
              <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
                <p className="font-semibold text-blue-800">
                  Statut de connexion : {user ? 'Connecté' : 'Non connecté'}
                </p>
                {user && (
                  <p className="text-blue-700 mt-2">
                    Utilisateur : {user.email}
                  </p>
                )}
              </div>
            </CardContent>
            <CardFooter>
              {user ? (
                <div className="space-x-2">
                  <Button asChild>
                    <Link to="/dashboard">Tableau de bord</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/profile">Mon profil</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-x-2">
                  <Button asChild>
                    <Link to="/login">Connexion</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/register">Inscription</Link>
                  </Button>
                </div>
              )}
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Baserow</CardTitle>
              <CardDescription>Gestion des données métier</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Baserow est utilisé pour gérer les données métier de l'application comme les membres, les événements, etc.
              </p>
              <div className="bg-orange-50 p-4 rounded-md border border-orange-100">
                <p className="font-semibold text-orange-800">
                  URL de l'API : baserow.lecoach.digital
                </p>
                <p className="text-orange-700 mt-2">
                  ID de la base de données : 189
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild disabled={!user}>
                <Link to="/members">
                  Accéder aux membres
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        {user && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">Exemple d'intégration Baserow</h2>
            <BaserowDataExample />
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
