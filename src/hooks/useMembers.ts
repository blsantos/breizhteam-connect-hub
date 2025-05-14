
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/components/ui/use-toast';

export const useMembers = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [businessAreas, setBusinessAreas] = useState<string[]>([]);
  const [professionalSpheres, setProfessionalSpheres] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [roles, setRoles] = useState<string[]>([]);
  const { toast } = useToast();

  const fetchMembers = async () => {
    try {
      setLoading(true);
      
      // First, get profiles for role information
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('*')
        .order('full_name', { ascending: true });
        
      if (profilesError) {
        throw profilesError;
      }
      
      // Then get members data
      const { data: membersData, error: membersError } = await supabase
        .from('members')
        .select('*')
        .order('full_name', { ascending: true });

      if (membersError) {
        throw membersError;
      }

      // Merge profiles and members data
      let combinedData = membersData || [];
      
      // Add role information from profiles to members
      if (profilesData) {
        combinedData = combinedData.map(member => {
          const matchingProfile = profilesData.find(profile => profile.id === member.user_id);
          return {
            ...member,
            role: matchingProfile?.role || 'member'
          };
        });
      }
      
      setMembers(combinedData);
      
      // Extract unique values for filters
      if (combinedData) {
        const areas = [...new Set(combinedData.map(member => member.business_area).filter(Boolean))];
        const spheres = [...new Set(combinedData.map(member => member.professional_sphere).filter(Boolean))];
        const memberCities = [...new Set(combinedData.map(member => member.city).filter(Boolean))];
        const memberRoles = [...new Set(combinedData.map(member => member.role).filter(Boolean))];
        
        setBusinessAreas(areas);
        setProfessionalSpheres(spheres);
        setCities(memberCities);
        setRoles(memberRoles);
      }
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

  const updateMember = async (id: string, memberData: Partial<any>) => {
    try {
      setLoading(true);
      
      const { error } = await supabase
        .from('members')
        .update(memberData)
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: "Membre mis à jour",
        description: "Les informations du membre ont été mises à jour avec succès"
      });
      
      // Refresh members list after update
      await fetchMembers();
      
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
        .from('members')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: "Membre supprimé",
        description: "Le membre a été supprimé avec succès"
      });
      
      // Remove from local state
      setMembers(members.filter(member => member.id !== id));
      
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
    loading,
    businessAreas,
    professionalSpheres,
    cities,
    roles,
    fetchMembers,
    updateMember,
    deleteMember
  };
};
