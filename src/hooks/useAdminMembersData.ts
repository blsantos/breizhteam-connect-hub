
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/components/ui/use-toast';

export const useAdminMembersData = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      setMembers(data || []);
    } catch (error) {
      console.error('Error fetching members:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de charger les membres"
      });
    } finally {
      setLoading(false);
    }
  };

  const updateMemberRole = async (userId: string, newRole: string) => {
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
      
      // Refresh the list
      fetchMembers();
    } catch (error) {
      console.error('Error updating role:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de mettre à jour le rôle"
      });
    }
  };

  const updateMemberStatus = async (userId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ status: newStatus })
        .eq('id', userId);
      
      if (error) throw error;
      
      toast({
        title: "Statut mis à jour",
        description: "Le statut de l'utilisateur a été mis à jour avec succès"
      });
      
      // Refresh the list
      fetchMembers();
    } catch (error) {
      console.error('Error updating status:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de mettre à jour le statut"
      });
    }
  };

  const updateMember = async (id: string, memberData: any) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update(memberData)
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: "Membre mis à jour",
        description: "Les informations du membre ont été mises à jour avec succès"
      });
      
      // Refresh the list
      fetchMembers();
      
      return { success: true };
    } catch (error) {
      console.error('Error updating member:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de mettre à jour le membre"
      });
      return { success: false, error };
    }
  };

  const deleteMember = async (id: string) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: "Membre supprimé",
        description: "Le membre a été supprimé avec succès"
      });
      
      // Refresh the list
      fetchMembers();
      
      return { success: true };
    } catch (error) {
      console.error('Error deleting member:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de supprimer le membre"
      });
      return { success: false, error };
    }
  };

  return {
    members,
    loading,
    fetchMembers,
    updateMemberRole,
    updateMemberStatus,
    updateMember,
    deleteMember
  };
};
