
import { createClient } from '@supabase/supabase-js';

// Utiliser directement les URL et clés de notre projet Supabase
const supabaseUrl = "https://bgieeteqxauvxturghgl.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJnaWVldGVxeGF1dnh0dXJnaGdsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQ0MTA5NTcsImV4cCI6MjA1OTk4Njk1N30.hUhdRDU1vz25qzzfpL8P7v74p7TWRplQ6p9TtRqqTvk";

// Créer le client Supabase avec les paramètres d'authentification appropriés
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    storage: localStorage,
    detectSessionInUrl: true
  }
});

// Helper functions for role-based access control
export const isAdmin = (profile: any) => {
  return profile?.role === 'admin';
};

export const isHost = (profile: any) => {
  return profile?.role === 'host';
};

export const isMember = (profile: any) => {
  return profile?.role === 'member' || isAdmin(profile) || isHost(profile);
};

export const hasAccessToRoute = (profile: any, requiredRole: 'admin' | 'host' | 'member') => {
  if (!profile) return false;
  
  switch (requiredRole) {
    case 'admin':
      return isAdmin(profile);
    case 'host':
      return isHost(profile) || isAdmin(profile);
    case 'member':
      return isMember(profile);
    default:
      return false;
  }
};
