
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/components/ui/use-toast';

export const useAdminData = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [hosts, setHosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      
      // Fetch all profiles (users authenticated in the system)
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('*');
      
      if (profilesError) throw profilesError;
      
      // Fetch all members (from members table, which might include imported members)
      const { data: membersData, error: membersError } = await supabase
        .from('members')
        .select('*');
      
      if (membersError) throw membersError;
      
      // Process profiles data
      const authenticatedMembers = profilesData?.filter(profile => 
        profile.role === 'member' || profile.role === 'user'
      ) || [];
      
      const authenticatedHosts = profilesData?.filter(profile => 
        profile.role === 'host'
      ) || [];
      
      // For members from the members table that don't have a matching profile,
      // we'll create virtual profile entries for them
      const allMembers = [...authenticatedMembers];
      
      // Add members from the members table that don't have a corresponding profile
      membersData?.forEach(member => {
        // Skip if this member is already in the profiles (to avoid duplicates)
        const existingProfileIndex = authenticatedMembers.findIndex(
          profile => profile.id === member.user_id || profile.email === member.email
        );
        
        if (existingProfileIndex === -1) {
          // Create a virtual profile for this member
          allMembers.push({
            id: member.id,
            full_name: member.full_name,
            email: member.email,
            company: member.company,
            phone: member.phone,
            business_area: member.business_area,
            status: member.status || 'active',
            role: 'member',
            created_at: member.created_at,
            updated_at: member.updated_at,
            // Flag to identify this as an imported member without an auth account
            imported_only: true
          });
        }
      });
      
      setMembers(allMembers);
      setHosts(authenticatedHosts);
      
      console.log('Loaded members:', allMembers.length);
      console.log('Loaded hosts:', authenticatedHosts.length);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de charger les utilisateurs"
      });
    } finally {
      setLoading(false);
    }
  };

  const updateUserRole = async (userId: string, newRole: string) => {
    try {
      // Check if this is an imported-only member without an auth account
      const member = members.find(m => m.id === userId);
      
      if (member?.imported_only) {
        // For imported-only members, update the members table
        const { error } = await supabase
          .from('members')
          .update({ status: newRole === 'inactive' ? 'inactive' : 'active' })
          .eq('id', userId);
        
        if (error) throw error;
      } else {
        // For authenticated users, update the profiles table
        const { error } = await supabase
          .from('profiles')
          .update({ role: newRole })
          .eq('id', userId);
        
        if (error) throw error;
      }
      
      toast({
        title: "Mise à jour réussie",
        description: "Le rôle de l'utilisateur a été mis à jour avec succès"
      });
      
      // Refresh the lists
      fetchUsers();
    } catch (error) {
      console.error('Error updating role:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de mettre à jour le rôle"
      });
    }
  };

  const updateMember = async (id: string, memberData: any) => {
    try {
      setLoading(true);
      
      // Check if this is an imported-only member without an auth account
      const member = members.find(m => m.id === id);
      
      if (member?.imported_only) {
        // For imported-only members, update the members table
        const { error } = await supabase
          .from('members')
          .update(memberData)
          .eq('id', id);
        
        if (error) throw error;
      } else {
        // For authenticated users, update the profiles table
        const { error } = await supabase
          .from('profiles')
          .update(memberData)
          .eq('id', id);
        
        if (error) throw error;
      }
      
      toast({
        title: "Membre mis à jour",
        description: "Les informations du membre ont été mises à jour avec succès"
      });
      
      // Refresh the lists
      fetchUsers();
      
      return { success: true };
    } catch (error) {
      console.error('Error updating member:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de mettre à jour le membre"
      });
      return { success: false, error };
    } finally {
      setLoading(false);
    }
  };

  const deleteMember = async (id: string) => {
    try {
      setLoading(true);
      
      // Check if this is an imported-only member without an auth account
      const member = members.find(m => m.id === id);
      
      if (member?.imported_only) {
        // For imported-only members, delete from the members table
        const { error } = await supabase
          .from('members')
          .delete()
          .eq('id', id);
        
        if (error) throw error;
      } else {
        // For authenticated users, delete from the profiles table
        const { error } = await supabase
          .from('profiles')
          .delete()
          .eq('id', id);
        
        if (error) throw error;
      }
      
      toast({
        title: "Membre supprimé",
        description: "Le membre a été supprimé avec succès"
      });
      
      // Refresh the lists
      fetchUsers();
      
      return { success: true };
    } catch (error) {
      console.error('Error deleting member:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de supprimer le membre"
      });
      return { success: false, error };
    } finally {
      setLoading(false);
    }
  };

  return {
    members,
    hosts,
    loading,
    updateUserRole,
    updateMember,
    deleteMember,
    fetchUsers
  };
};
