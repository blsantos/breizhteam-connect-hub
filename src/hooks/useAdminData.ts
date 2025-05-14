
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
      
      // Fetch members (profiles with member/user role)
      const { data: membersData, error: membersError } = await supabase
        .from('profiles')
        .select('*')
        .or('role.eq.user,role.eq.member');
      
      if (membersError) throw membersError;
      
      // Fetch hosts (profiles with host role)
      const { data: hostsData, error: hostsError } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'host');
      
      if (hostsError) throw hostsError;
      
      setMembers(membersData || []);
      setHosts(hostsData || []);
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
      const { error } = await supabase
        .from('profiles')
        .update({ role: newRole })
        .eq('id', userId);
      
      if (error) throw error;
      
      toast({
        title: "Rôle mis à jour",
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
      
      const { error } = await supabase
        .from('profiles')
        .update(memberData)
        .eq('id', id);

      if (error) throw error;
      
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
      
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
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
