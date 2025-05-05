
import React, { createContext, useContext } from 'react';
import { useAuthState } from '@/hooks/useAuthState';
import { useAuthMethods } from '@/hooks/useAuthMethods';
import type { AuthContextType } from '@/types/auth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, session, profile, loading, authError, setProfile, refreshSession } = useAuthState();
  const { 
    signIn, 
    signInWithOAuth, 
    signUp, 
    signOut, 
    updateProfile: updateProfileMethod,
    resetPassword,
    updatePassword
  } = useAuthMethods();

  const updateProfile = async (data: any) => {
    if (!user) {
      throw new Error('User must be logged in to update profile');
    }

    try {
      const updatedProfile = await updateProfileMethod(user.id, data);
      setProfile({ ...profile, ...updatedProfile });
      return updatedProfile;
    } catch (error) {
      console.error('Error in updateProfile:', error);
      throw error;
    }
  };

  const value = {
    user,
    session,
    profile,
    loading,
    authError,
    signIn,
    signUp,
    signOut,
    updateProfile,
    signInWithOAuth,
    resetPassword,
    updatePassword,
    refreshSession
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
