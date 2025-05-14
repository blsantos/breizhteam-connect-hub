
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export const useMembers = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [businessAreas, setBusinessAreas] = useState<string[]>([]);
  const [professionalSpheres, setProfessionalSpheres] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [roles, setRoles] = useState<string[]>([]);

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
    fetchMembers
  };
};
