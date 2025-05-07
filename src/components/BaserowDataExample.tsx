
import React, { useEffect, useState } from 'react';
import { useBaserow } from '@/hooks/useBaserow';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { BASEROW_TABLES } from '@/lib/baserow-config';

interface ExampleData {
  id: number;
  // Ajoutez ici les champs que vous attendez de Baserow
  [key: string]: any;
}

const BaserowDataExample = () => {
  const [data, setData] = useState<ExampleData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const baserow = useBaserow();

  useEffect(() => {
    const fetchData = async () => {
      if (!baserow.isReady) return;
      
      try {
        setIsLoading(true);
        
        // Remplacez "TABLE_ID" par l'ID réel de votre table dans Baserow
        // Par exemple: BASEROW_TABLES.MEMBERS si défini dans baserow-config.ts
        const tableId = "TABLE_ID"; // À remplacer par votre ID de table
        
        const result = await baserow.getRows<ExampleData>(tableId);
        setData(result);
        
        toast.success('Données récupérées avec succès');
      } catch (error) {
        console.error('Erreur lors de la récupération des données Baserow:', error);
        toast.error('Impossible de charger les données');
      } finally {
        setIsLoading(false);
      }
    };

    if (baserow.isReady) {
      fetchData();
    }
  }, [baserow.isReady]);

  if (baserow.error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-red-500">Erreur de connexion</CardTitle>
          <CardDescription>
            Impossible de se connecter à Baserow
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>{baserow.error.message}</p>
        </CardContent>
        <CardFooter>
          <Button onClick={() => window.location.reload()}>Réessayer</Button>
        </CardFooter>
      </Card>
    );
  }

  if (baserow.isLoading || isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle><Skeleton className="h-6 w-1/2" /></CardTitle>
          <CardDescription><Skeleton className="h-4 w-3/4" /></CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Données Baserow</CardTitle>
        <CardDescription>
          Exemple d'intégration avec Baserow
        </CardDescription>
      </CardHeader>
      <CardContent>
        {data.length > 0 ? (
          <div>
            <h3 className="font-medium mb-2">Données récupérées :</h3>
            <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        ) : (
          <p className="text-gray-500">Aucune donnée trouvée</p>
        )}
      </CardContent>
      <CardFooter>
        <Button 
          onClick={async () => {
            try {
              setIsLoading(true);
              // Remplacez par votre ID de table
              const tableId = "TABLE_ID";
              const result = await baserow.getRows<ExampleData>(tableId);
              setData(result);
              toast.success('Données actualisées');
            } catch (error) {
              toast.error('Erreur lors de l\'actualisation');
            } finally {
              setIsLoading(false);
            }
          }}
        >
          Actualiser les données
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BaserowDataExample;
