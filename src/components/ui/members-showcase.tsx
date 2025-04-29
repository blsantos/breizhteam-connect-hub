
import { useState, useEffect } from "react";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { supabase } from "@/lib/supabase";

export function MembersShowcase() {
  const [testimonials, setTestimonials] = useState([
    {
      quote:
        "Breizhteam m'a permis de développer mon réseau professionnel et de trouver de nouveaux partenaires locaux pour ma startup.",
      name: "Marie Durand",
      designation: "Fondatrice de EcoBreizh",
      src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    },
    {
      quote:
        "Grâce aux événements de networking, j'ai pu présenter mon entreprise à des acteurs clés de la région et développer mon chiffre d'affaires.",
      name: "Thomas Legrand",
      designation: "Directeur de TechOuest",
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    }
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMembers() {
      try {
        setLoading(true);
        
        // First, get profiles for role information
        const { data: profilesData, error: profilesError } = await supabase
          .from('profiles')
          .select('*');
          
        if (profilesError) {
          throw profilesError;
        }
        
        // Fetch members with testimonials (bio field)
        const { data, error } = await supabase
          .from('members')
          .select('*')
          .not('bio', 'is', null)
          .limit(5);

        if (error) {
          throw error;
        }

        if (data && data.length > 0) {
          // Add role information from profiles to members
          const enhancedData = data.map(member => {
            const matchingProfile = profilesData?.find(profile => profile.id === member.user_id);
            return {
              ...member,
              role: matchingProfile?.role || 'member'
            };
          });
          
          // Transform members data to testimonial format
          const memberTestimonials = enhancedData.map(member => {
            let designation = member.position ? `${member.position}` : "";
            
            if (member.company) {
              designation += designation ? ` chez ${member.company}` : member.company;
            }
            
            if (member.role) {
              const roleText = member.role === 'admin' ? '· Administrateur' : 
                               member.role === 'host' ? '· Hôte Partenaire' : '';
              if (roleText) {
                designation += ` ${roleText}`;
              }
            }
            
            return {
              quote: member.bio || "Membre du réseau Breizhteam Connections",
              name: member.full_name,
              designation: designation || "Entrepreneur Breton",
              src: member.profile_image_url || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
            };
          });
          
          setTestimonials(memberTestimonials);
        }
      } catch (error) {
        console.error('Error fetching member testimonials:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchMembers();
  }, []);

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos membres témoignent
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez les expériences des entrepreneurs qui font partie du réseau Breizhteam
          </p>
        </div>
        
        <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
      </div>
    </section>
  );
}
