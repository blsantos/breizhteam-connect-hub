
import { hasAccessToRoute, isAdmin, isHost, isMember } from '@/lib/supabase';
import type { Profile } from '@/types/auth';

export type AccessRole = 'admin' | 'host' | 'member' | 'public';

export const checkAccessRights = (profile: Profile | null, requiredRole: AccessRole): boolean => {
  if (requiredRole === 'public') return true;
  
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

export const getRedirectPath = (profile: Profile | null): string => {
  if (!profile) return '/login';
  
  if (isAdmin(profile)) return '/admin/dashboard';
  if (isHost(profile)) return '/host/dashboard';
  return '/dashboard';
};
