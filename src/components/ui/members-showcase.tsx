
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

export function MembersShowcase() {
  const testimonials = [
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
    },
    {
      quote:
        "Le réseau Breizhteam m'a aidé à comprendre les spécificités du marché breton et à adapter mon offre pour mieux répondre aux besoins locaux.",
      name: "Sophie Martin",
      designation: "Consultante en Marketing Digital",
      src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    },
    {
      quote:
        "J'ai pu nouer des partenariats stratégiques avec d'autres entrepreneurs bretons qui partagent mes valeurs d'innovation responsable.",
      name: "Pierre Moreau",
      designation: "CEO de BretagneTech",
      src: "https://images.unsplash.com/photo-1639149888905-fb39731f2e6c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    },
    {
      quote:
        "Les mentors du réseau m'ont guidé dans la croissance de mon entreprise et m'ont aidé à éviter des erreurs cruciales dans mon développement.",
      name: "Claire Lefèvre",
      designation: "Fondatrice de ArtisanBreizh",
      src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    },
  ];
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
