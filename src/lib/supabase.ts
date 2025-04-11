
import { createClient } from '@supabase/supabase-js';

// These will be replaced with environment variables in production
// For now using placeholders for development
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
