
import { supabase } from './supabase';
import { BASEROW_API_URL, BASEROW_ENDPOINTS } from './baserow-config';

/**
 * Client pour l'API Baserow avec authentification
 */
class BaserowClient {
  private apiUrl: string;
  private apiToken: string | null = null;

  constructor(apiUrl: string) {
    this.apiUrl = apiUrl;
  }

  /**
   * Configure l'authentification pour Baserow
   * Note: Vous devrez implémenter la méthode d'obtention du token selon votre cas d'usage
   */
  async setApiToken(token: string) {
    this.apiToken = token;
  }

  /**
   * Vérifie si un token API est disponible
   */
  hasApiToken(): boolean {
    return !!this.apiToken;
  }

  /**
   * Headers de base pour les requêtes API
   */
  private getHeaders() {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.apiToken) {
      headers['Authorization'] = `Token ${this.apiToken}`;
    }

    return headers;
  }

  /**
   * Méthode générique pour exécuter une requête API
   */
  private async fetchWithAuth<T>(
    endpoint: string, 
    options: { method: string; body?: any }
  ): Promise<T> {
    // Si nous n'avons pas de token et que l'authentification est requise pour Baserow,
    // nous pouvons essayer de l'obtenir ici ou gérer cette situation
    
    const url = `${this.apiUrl}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        method: options.method,
        headers: this.getHeaders(),
        body: options.body ? JSON.stringify(options.body) : undefined,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.error || `API error: ${response.statusText}`);
      }

      return await response.json() as T;
    } catch (error) {
      console.error('Baserow API error:', error);
      throw error;
    }
  }

  /**
   * Récupère toutes les lignes d'une table
   */
  async getRows<T>(tableId: string, params?: Record<string, string>): Promise<T[]> {
    let endpoint = BASEROW_ENDPOINTS.rows(tableId);
    
    if (params) {
      const queryParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        queryParams.append(key, value);
      });
      endpoint += `?${queryParams.toString()}`;
    }
    
    const response = await this.fetchWithAuth<{results: T[]}>(endpoint, { method: 'GET' });
    return response.results;
  }

  /**
   * Récupère une ligne spécifique d'une table
   */
  async getRow<T>(tableId: string, rowId: number): Promise<T> {
    const endpoint = BASEROW_ENDPOINTS.row(tableId, rowId);
    return this.fetchWithAuth<T>(endpoint, { method: 'GET' });
  }

  /**
   * Crée une nouvelle ligne dans une table
   */
  async createRow<T>(tableId: string, data: Record<string, any>): Promise<T> {
    const endpoint = BASEROW_ENDPOINTS.rows(tableId);
    return this.fetchWithAuth<T>(endpoint, { 
      method: 'POST',
      body: data
    });
  }

  /**
   * Met à jour une ligne existante dans une table
   */
  async updateRow<T>(tableId: string, rowId: number, data: Record<string, any>): Promise<T> {
    const endpoint = BASEROW_ENDPOINTS.row(tableId, rowId);
    return this.fetchWithAuth<T>(endpoint, { 
      method: 'PATCH',
      body: data
    });
  }

  /**
   * Supprime une ligne d'une table
   */
  async deleteRow(tableId: string, rowId: number): Promise<void> {
    const endpoint = BASEROW_ENDPOINTS.row(tableId, rowId);
    await this.fetchWithAuth<void>(endpoint, { method: 'DELETE' });
  }
}

// Exporter une instance unique du client Baserow
export const baserowClient = new BaserowClient(BASEROW_API_URL);

// Hook pour intégrer l'authentification Baserow avec Supabase
export const setupBaserowAuth = async (baserowApiToken?: string) => {
  try {
    if (baserowApiToken) {
      // Si un token API est fourni directement
      baserowClient.setApiToken(baserowApiToken);
      return true;
    }
    
    // Si nous voulons récupérer le token depuis Supabase ou autre source
    // Cette partie est à adapter selon votre mécanisme d'authentification
    const { data: { session } } = await supabase.auth.getSession();
    
    if (session?.access_token) {
      // Ici, vous pourriez avoir besoin d'échanger le token Supabase
      // contre un token Baserow, ou avoir stocké le token Baserow
      // dans le profil utilisateur
      
      // Exemple fictif:
      // const { data: profile } = await supabase
      //   .from('profiles')
      //   .select('baserow_token')
      //   .eq('id', session.user.id)
      //   .single();
      
      // if (profile?.baserow_token) {
      //   baserowClient.setApiToken(profile.baserow_token);
      //   return true;
      // }
      
      // Pour l'instant, supposons un token fixe pour le développement
      // À remplacer par votre logique d'authentification réelle
      console.log("Authentification Baserow: utilisation d'un token fixe pour développement");
      baserowClient.setApiToken("your-test-token-here");
      return true;
    }
    
    return false;
  } catch (error) {
    console.error("Erreur lors de la configuration de l'authentification Baserow:", error);
    return false;
  }
};
