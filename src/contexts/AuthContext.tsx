
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { User, Provider, Session } from '@supabase/supabase-js';
import { toast } from 'sonner';

type AuthContextType = {
  user: User | null;
  session: Session | null;
  profile: any | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<any>;
  signUp: (email: string, password: string, userData: any) => Promise<any>;
  signOut: () => Promise<void>;
  updateProfile: (data: any) => Promise<any>;
  signInWithOAuth: (provider: Provider) => Promise<any>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, newSession) => {
        console.log('Auth state changed:', event, newSession?.user?.email);
        
        setSession(newSession);
        setUser(newSession?.user || null);
        
        if (newSession?.user) {
          setTimeout(() => {
            fetchProfile(newSession.user.id);
          }, 0);
        } else {
          setProfile(null);
        }
        
        setLoading(false);
      }
    );

    // THEN check for existing session
    const initializeAuth = async () => {
      try {
        const { data: { session: existingSession } } = await supabase.auth.getSession();
        
        console.log('Existing session check:', existingSession?.user?.email || 'No session');
        
        setSession(existingSession);
        setUser(existingSession?.user || null);
        
        if (existingSession?.user) {
          await fetchProfile(existingSession.user.id);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const fetchProfile = async (userId: string) => {
    try {
      console.log('Fetching profile for user:', userId);
      
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (error) {
        console.error('Error fetching profile:', error);
        return;
      }

      console.log('Profile data:', data);
      setProfile(data);
    } catch (error) {
      console.error('Unexpected error fetching profile:', error);
    }
  };

  const signIn = async (email: string, password: string) => {
    console.log('Attempting to sign in with email:', email);
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      
      if (error) {
        console.error('Sign in error:', error);
        return { data, error };
      }
      
      console.log('Sign in successful:', data.user?.email);
      toast.success('Connexion réussie');
      
      return { data, error: null };
    } catch (error) {
      console.error('Unexpected sign in error:', error);
      return { data: null, error };
    }
  };

  const signInWithOAuth = async (provider: Provider) => {
    console.log(`Attempting to sign in with ${provider}`);
    
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/dashboard`,
        }
      });
      
      if (error) {
        console.error(`${provider} login error:`, error);
      } else {
        console.log(`${provider} login initiated:`, data);
      }
      
      return { data, error };
    } catch (error) {
      console.error(`Unexpected ${provider} login error:`, error);
      return { data: null, error };
    }
  };

  const signUp = async (email: string, password: string, userData: any) => {
    console.log("Tentative d'inscription avec:", { email, userData });
    
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({ 
        email, 
        password,
        options: {
          data: {
            full_name: userData.fullName || '',
            company: userData.company || '',
            phone: userData.phone || '',
          },
          emailRedirectTo: `${window.location.origin}/dashboard`
        }
      });
      
      if (authError) {
        console.error("Erreur d'authentification:", authError);
        return { data: null, error: authError };
      }

      console.log("Inscription réussie:", authData);

      // Create profile
      if (authData?.user) {
        const { error: profileError } = await supabase
          .from('profiles')
          .insert([
            { 
              id: authData.user.id,
              full_name: userData.fullName,
              company: userData.company,
              business_area: userData.businessArea,
              phone: userData.phone,
              status: 'pending' // Requires admin approval
            }
          ]);

        if (profileError) {
          console.error("Erreur de création de profil:", profileError);
          return { data: authData, error: profileError };
        }
        
        console.log("Profil créé avec succès");
        toast.success("Inscription réussie! Veuillez vérifier votre email.");
      }

      return { data: authData, error: null };
    } catch (error) {
      console.error("Erreur inattendue lors de l'inscription:", error);
      return { data: null, error };
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('Error signing out:', error);
        throw error;
      }
      console.log('Sign out successful');
      toast.success('Déconnexion réussie');
      
      setUser(null);
      setProfile(null);
      setSession(null);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  const updateProfile = async (data: any) => {
    if (!user) {
      throw new Error('User must be logged in to update profile');
    }

    const { error } = await supabase
      .from('profiles')
      .update(data)
      .eq('id', user.id);

    if (error) {
      throw error;
    }

    // Update local profile state
    setProfile({ ...profile, ...data });
    return { ...profile, ...data };
  };

  const value = {
    user,
    session,
    profile,
    loading,
    signIn,
    signUp,
    signOut,
    updateProfile,
    signInWithOAuth
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
