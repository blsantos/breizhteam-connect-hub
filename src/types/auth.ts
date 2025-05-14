
import { User, Provider, Session } from '@supabase/supabase-js';

export type ProfileRole = 'admin' | 'host' | 'member' | 'user';
export type ProfileStatus = 'active' | 'pending' | 'inactive';

export type Profile = {
  id: string;
  full_name?: string;
  avatar_url?: string;
  role?: ProfileRole;
  status?: ProfileStatus;
  company?: string;
  business_area?: string;
  phone?: string;
  address?: string;
  bio?: string;
  website?: string;
  created_at?: string;
  updated_at?: string;
};

export type AuthContextType = {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  authError?: string | null;
  signIn: (email: string, password: string) => Promise<any>;
  signUp: (email: string, password: string, userData: any) => Promise<any>;
  signOut: () => Promise<void>;
  updateProfile: (data: any) => Promise<any>;
  signInWithOAuth: (provider: Provider) => Promise<any>;
  resetPassword: (email: string) => Promise<{ error: any }>;
  updatePassword: (newPassword: string) => Promise<{ error: any }>;
  refreshSession?: () => Promise<Session | null>;
};
