
import { useState, useEffect } from 'react';
import { baserowClient, setupBaserowAuth } from '@/lib/baserow-client';
import { useAuth } from '@/contexts/AuthContext';

/**
 * Hook personnalisé pour utiliser l'API Baserow
 */
export function useBaserow() {
  const { user, session } = useAuth(); // Utilise l'authentification Supabase
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // Initialiser l'authentification Baserow lorsque l'utilisateur est connecté via Supabase
  useEffect(() => {
    const initBaserow = async () => {
      try {
        if (user) {
          setIsLoading(true);
          const authSuccess = await setupBaserowAuth();
          setIsReady(authSuccess);
        } else {
          setIsReady(false);
        }
      } catch (err) {
        console.error('Erreur lors de l\'initialisation de Baserow:', err);
        setError(err instanceof Error ? err : new Error('Erreur inconnue lors de l\'initialisation de Baserow'));
        setIsReady(false);
      } finally {
        setIsLoading(false);
      }
    };

    initBaserow();
  }, [user, session]);

  /**
   * Récupère toutes les lignes d'une table
   */
  const getRows = async <T>(tableId: string, params?: Record<string, string>): Promise<T[]> => {
    try {
      if (!isReady) {
        throw new Error('Baserow n\'est pas prêt. Vérifiez l\'authentification.');
      }
      return await baserowClient.getRows<T>(tableId, params);
    } catch (err) {
      console.error('Erreur lors de la récupération des données:', err);
      throw err;
    }
  };

  /**
   * Récupère une ligne spécifique
   */
  const getRow = async <T>(tableId: string, rowId: number): Promise<T> => {
    try {
      if (!isReady) {
        throw new Error('Baserow n\'est pas prêt. Vérifiez l\'authentification.');
      }
      return await baserowClient.getRow<T>(tableId, rowId);
    } catch (err) {
      console.error('Erreur lors de la récupération de la ligne:', err);
      throw err;
    }
  };

  /**
   * Crée une nouvelle ligne
   */
  const createRow = async <T>(tableId: string, data: Record<string, any>): Promise<T> => {
    try {
      if (!isReady) {
        throw new Error('Baserow n\'est pas prêt. Vérifiez l\'authentification.');
      }
      return await baserowClient.createRow<T>(tableId, data);
    } catch (err) {
      console.error('Erreur lors de la création de la ligne:', err);
      throw err;
    }
  };

  /**
   * Met à jour une ligne existante
   */
  const updateRow = async <T>(tableId: string, rowId: number, data: Record<string, any>): Promise<T> => {
    try {
      if (!isReady) {
        throw new Error('Baserow n\'est pas prêt. Vérifiez l\'authentification.');
      }
      return await baserowClient.updateRow<T>(tableId, rowId, data);
    } catch (err) {
      console.error('Erreur lors de la mise à jour de la ligne:', err);
      throw err;
    }
  };

  /**
   * Supprime une ligne
   */
  const deleteRow = async (tableId: string, rowId: number): Promise<void> => {
    try {
      if (!isReady) {
        throw new Error('Baserow n\'est pas prêt. Vérifiez l\'authentification.');
      }
      await baserowClient.deleteRow(tableId, rowId);
    } catch (err) {
      console.error('Erreur lors de la suppression de la ligne:', err);
      throw err;
    }
  };

  return {
    isReady,
    isLoading,
    error,
    getRows,
    getRow,
    createRow,
    updateRow,
    deleteRow
  };
}
