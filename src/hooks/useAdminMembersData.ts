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
      
      // Fetch all profiles (authenticated users)
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select(`
          id,
          full_name,
          company,
          phone,
          business_area,
          address,
          bio,
          website,
          avatar_url,
          status,
          role,
          created_at,
          updated_at
        `)
        .order('created_at', { ascending: false });
      
      if (profilesError) throw profilesError;
      
      // Fetch all members (imported members without auth)
      const { data: membersData, error: membersError } = await supabase
        .from('members')
        .select(`
          id,
          user_id,
          full_name,
          email,
          company,
          position,
          business_area,
          phone,
          bio,
          website,
          linkedin_url,
          twitter_url,
          facebook_url,
          instagram_url,
          profile_image_url,
          status,
          created_at,
          updated_at
        `)
        .order('created_at', { ascending: false });
      
      if (membersError) throw membersError;
      
      // Start with profiles data
      const allMembers = [...(profilesData || [])];
      
      // Add imported members that don't have corresponding profiles
      membersData?.forEach(member => {
        const existingProfile = profilesData?.find(
          profile => profile.id === member.user_id
        );
        
        if (!existingProfile) {
          // Create a normalized member object matching the profiles structure
          const normalizedMember = {
            id: member.id,
            full_name: member.full_name,
            company: member.company,
            phone: member.phone,
            business_area: member.business_area,
            address: null, // members table doesn't have address
            bio: member.bio,
            website: member.website,
            avatar_url: member.profile_image_url, // map profile_image_url to avatar_url
            status: member.status,
            role: 'member',
            created_at: member.created_at,
            updated_at: member.updated_at,
            // Additional fields from members table
            email: member.email,
            position: member.position,
            linkedin_url: member.linkedin_url,
            twitter_url: member.twitter_url,
            facebook_url: member.facebook_url,
            instagram_url: member.instagram_url,
            imported_only: true
          };
          allMembers.push(normalizedMember);
        }
      });
      
      setMembers(allMembers);
      console.log('Loaded members:', allMembers.length);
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
      const member = members.find(m => m.id === userId);
      
      if (member?.imported_only) {
        // For imported members, we don't change role as they don't have auth accounts
        toast({
          variant: "destructive",
          title: "Action non supportée",
          description: "Impossible de modifier le rôle d'un membre importé"
        });
        return;
      }
      
      const { error } = await supabase
        .from('profiles')
        .update({ role: newRole })
        .eq('id', userId);
      
      if (error) throw error;
      
      toast({
        title: "Rôle mis à jour",
        description: "Le rôle de l'utilisateur a été mis à jour avec succès"
      });
      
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
      const member = members.find(m => m.id === userId);
      
      if (member?.imported_only) {
        const { error } = await supabase
          .from('members')
          .update({ status: newStatus })
          .eq('id', userId);
        
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('profiles')
          .update({ status: newStatus })
          .eq('id', userId);
        
        if (error) throw error;
      }
      
      toast({
        title: "Statut mis à jour",
        description: "Le statut de l'utilisateur a été mis à jour avec succès"
      });
      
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
      const member = members.find(m => m.id === id);
      
      if (member?.imported_only) {
        const { error } = await supabase
          .from('members')
          .update(memberData)
          .eq('id', id);
        
        if (error) throw error;
      } else {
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
      const member = members.find(m => m.id === id);
      
      if (member?.imported_only) {
        const { error } = await supabase
          .from('members')
          .delete()
          .eq('id', id);
        
        if (error) throw error;
      } else {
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
