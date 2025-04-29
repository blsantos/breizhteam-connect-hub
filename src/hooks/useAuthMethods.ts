import React from 'react';
import { toast } from 'sonner';
import { Provider } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

export const useAuthMethods = () => {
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
              status: 'pending'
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
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  const updateProfile = async (userId: string, data: any) => {
    try {
      console.log('Updating profile for user:', userId, 'with data:', data);
      
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: data.full_name,
          company: data.company,
          business_area: data.business_area,
          phone: data.phone,
          address: data.address,
          bio: data.bio,
          website: data.website,
          avatar_url: data.avatar_url
        })
        .eq('id', userId);

      if (error) {
        console.error('Profile update error:', error);
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Unexpected profile update error:', error);
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      console.log('Attempting password reset for:', email);
      
      // Utiliser l'URL actuelle dynamiquement pour la redirection
      const currentOrigin = window.location.origin;
      console.log('Using redirect URL:', `${currentOrigin}/reset-password`);
      
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${currentOrigin}/reset-password`
      });
      
      if (error) {
        console.error('Password reset error:', error);
        toast.error('Erreur de réinitialisation de mot de passe', {
          description: error.message
        });
        return { error };
      }
      
      toast.success('Email de réinitialisation envoyé', {
        description: 'Vérifiez votre boîte de réception'
      });
      
      return { error: null };
    } catch (error) {
      console.error('Unexpected password reset error:', error);
      toast.error('Erreur inattendue', {
        description: 'Veuillez réessayer plus tard'
      });
      return { error };
    }
  };

  const updatePassword = async (newPassword: string) => {
    try {
      const { error } = await supabase.auth.updateUser({ 
        password: newPassword 
      });
      
      if (error) {
        console.error('Password update error:', error);
        toast.error('Échec de la mise à jour du mot de passe', {
          description: error.message
        });
        return { error };
      }
      
      toast.success('Mot de passe mis à jour avec succès');
      return { error: null };
    } catch (error) {
      console.error('Unexpected password update error:', error);
      toast.error('Erreur inattendue', {
        description: 'Veuillez réessayer plus tard'
      });
      return { error };
    }
  };

  return {
    signIn,
    signInWithOAuth,
    signUp,
    signOut,
    updateProfile,
    resetPassword,
    updatePassword
  };
};
