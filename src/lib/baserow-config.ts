
// Configuration pour l'API Baserow
export const BASEROW_API_URL = "https://baserow.lecoach.digital/api";
export const BASEROW_DATABASE_ID = "189";

// Constantes pour les tables Baserow (à compléter selon vos besoins)
export const BASEROW_TABLES = {
  // Exemple : MEMBERS: "12345",
  // Ajoutez ici les IDs de vos tables
};

// Configuration des endpoints de l'API
export const BASEROW_ENDPOINTS = {
  rows: (tableId: string) => `/database/rows/table/${tableId}/`,
  row: (tableId: string, rowId: number) => `/database/rows/table/${tableId}/${rowId}/`,
};
