
/**
 * Types pour l'API Baserow
 * Adaptez ces types selon la structure de vos tables Baserow
 */

// Type générique pour une ligne Baserow
export interface BaserowRow {
  id: number;
}

// Type générique pour les réponses de l'API Baserow
export interface BaserowResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// Exemple de type pour une table de membres
// Adaptez selon votre structure de données
export interface BaserowMember extends BaserowRow {
  field_123?: string; // nom
  field_124?: string; // email
  field_125?: string; // entreprise
  field_126?: string; // téléphone
  // Ajoutez d'autres champs selon votre structure
}

// Ajoutez d'autres interfaces pour vos données selon vos besoins
