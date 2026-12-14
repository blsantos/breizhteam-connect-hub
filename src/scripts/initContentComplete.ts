import { contentService } from '../services/content'

interface ContentData {
  key: string
  type: 'text' | 'rich_text' | 'number' | 'url' | 'color' | 'image'
  value: string
  defaultValue: string
  description: string
  category: string
  page: string
  order: number
}

const defaultContent: ContentData[] = [
  // === NAVIGATION / HEADER ===
  {
    key: 'site_name',
    type: 'text',
    value: 'BreizhTeam Connections',
    defaultValue: 'BreizhTeam Connections',
    description: 'Nom du site dans la navigation',
    category: 'navigation',
    page: 'global',
    order: 1
  },
  {
    key: 'nav_accueil',
    type: 'text',
    value: 'Accueil',
    defaultValue: 'Accueil',
    description: 'Lien navigation - Accueil',
    category: 'navigation',
    page: 'global',
    order: 2
  },
  {
    key: 'nav_navigateurs_affaires',
    type: 'text',
    value: '⎈ Les Navigateurs d\'Affaires',
    defaultValue: '⎈ Les Navigateurs d\'Affaires',
    description: 'Lien navigation - Navigateurs d\'Affaires',
    category: 'navigation',
    page: 'global',
    order: 3
  },
  {
    key: 'nav_phares_networking',
    type: 'text',
    value: '♖ Les Phares du Networking',
    defaultValue: '♖ Les Phares du Networking',
    description: 'Lien navigation - Phares du Networking',
    category: 'navigation',
    page: 'global',
    order: 4
  },
  {
    key: 'nav_prochains_rdv',
    type: 'text',
    value: '♥ Prochains RDV',
    defaultValue: '♥ Prochains RDV',
    description: 'Lien navigation - Prochains RDV',
    category: 'navigation',
    page: 'global',
    order: 5
  },
  {
    key: 'nav_applications',
    type: 'text',
    value: 'Applications',
    defaultValue: 'Applications',
    description: 'Lien navigation - Applications',
    category: 'navigation',
    page: 'global',
    order: 6
  },

  // === PAGE D'ACCUEIL - HERO SECTION ===
  {
    key: 'hero_title',
    type: 'text',
    value: 'Bienvenue sur BreizhTeam Connections',
    defaultValue: 'Bienvenue sur BreizhTeam Connections',
    description: 'Titre principal de la page d\'accueil',
    category: 'hero',
    page: 'home',
    order: 1
  },
  {
    key: 'hero_subtitle',
    type: 'text',
    value: 'Là où le réseautage prend une nouvelle dimension',
    defaultValue: 'Là où le réseautage prend une nouvelle dimension',
    description: 'Sous-titre de la page d\'accueil',
    category: 'hero',
    page: 'home',
    order: 2
  },
  {
    key: 'hero_description',
    type: 'rich_text',
    value: 'Plongez au cœur de BreizhTeam Connections, votre plateforme dédiée à l\'expansion de votre univers professionnel dans l\'authentique esprit breton. Ici, nous cultivons l\'art de la rencontre, fusionnant tradition et modernité pour tisser des liens d\'affaires solides et durables.',
    defaultValue: 'Plongez au cœur de BreizhTeam Connections, votre plateforme dédiée à l\'expansion de votre univers professionnel dans l\'authentique esprit breton.',
    description: 'Description principale de la page d\'accueil',
    category: 'hero',
    page: 'home',
    order: 3
  },
  {
    key: 'hero_cta_button',
    type: 'text',
    value: 'Rejoindre la communauté',
    defaultValue: 'Rejoindre la communauté',
    description: 'Bouton d\'action principal',
    category: 'hero',
    page: 'home',
    order: 4
  },

  // === PAGE D'ACCUEIL - FEATURES SECTION ===
  {
    key: 'features_title',
    type: 'text',
    value: 'Notre Communauté',
    defaultValue: 'Notre Communauté',
    description: 'Titre de la section fonctionnalités',
    category: 'features',
    page: 'home',
    order: 1
  },
  {
    key: 'features_subtitle',
    type: 'text',
    value: 'Trois piliers pour un réseautage authentique et efficace',
    defaultValue: 'Trois piliers pour un réseautage authentique et efficace',
    description: 'Sous-titre de la section fonctionnalités',
    category: 'features',
    page: 'home',
    order: 2
  },

  // === MEMBRES FEATURE ===
  {
    key: 'members_feature_title',
    type: 'text',
    value: 'Les Membres',
    defaultValue: 'Les Membres',
    description: 'Titre de la section membres',
    category: 'features',
    page: 'home',
    order: 3
  },
  {
    key: 'members_feature_description',
    type: 'rich_text',
    value: 'Rejoignez une communauté d\'esprits avant-gardistes : entrepreneurs bretons, créateurs d\'innovation, artisans du changement. Ensemble, nous façonnons le futur des affaires en Bretagne et au-delà.',
    defaultValue: 'Rejoignez une communauté d\'esprits avant-gardistes : entrepreneurs bretons, créateurs d\'innovation.',
    description: 'Description de la section membres',
    category: 'features',
    page: 'home',
    order: 4
  },

  // === ÉVÉNEMENTS FEATURE ===
  {
    key: 'events_feature_title',
    type: 'text',
    value: 'Les Événements',
    defaultValue: 'Les Événements',
    description: 'Titre de la section événements',
    category: 'features',
    page: 'home',
    order: 5
  },
  {
    key: 'events_feature_description',
    type: 'rich_text',
    value: 'Des rencontres authentiques dans l\'esprit breton : networking, conférences, ateliers collaboratifs. Chaque événement est une opportunité de tisser des liens durables.',
    defaultValue: 'Des rencontres authentiques dans l\'esprit breton : networking, conférences, ateliers collaboratifs.',
    description: 'Description de la section événements',
    category: 'features',
    page: 'home',
    order: 6
  },

  // === LIEUX FEATURE ===
  {
    key: 'venues_feature_title',
    type: 'text',
    value: 'Les Lieux',
    defaultValue: 'Les Lieux',
    description: 'Titre de la section lieux',
    category: 'features',
    page: 'home',
    order: 7
  },
  {
    key: 'venues_feature_description',
    type: 'rich_text',
    value: 'Découvrez les espaces emblématiques de Bretagne qui accueillent nos rencontres. Des lieux chargés d\'histoire aux espaces modernes d\'innovation.',
    defaultValue: 'Découvrez les espaces emblématiques de Bretagne qui accueillent nos rencontres.',
    description: 'Description de la section lieux',
    category: 'features',
    page: 'home',
    order: 8
  },

  // === STATISTIQUES ===
  {
    key: 'stats_title',
    type: 'text',
    value: 'Notre Impact',
    defaultValue: 'Notre Impact',
    description: 'Titre de la section statistiques',
    category: 'stats',
    page: 'home',
    order: 1
  },
  {
    key: 'stats_members_number',
    type: 'number',
    value: '1250',
    defaultValue: '1250',
    description: 'Nombre de membres actifs',
    category: 'stats',
    page: 'home',
    order: 2
  },
  {
    key: 'stats_members_label',
    type: 'text',
    value: 'Membres Actifs',
    defaultValue: 'Membres Actifs',
    description: 'Label pour le nombre de membres',
    category: 'stats',
    page: 'home',
    order: 3
  },
  {
    key: 'stats_events_number',
    type: 'number',
    value: '180',
    defaultValue: '180',
    description: 'Nombre d\'événements organisés',
    category: 'stats',
    page: 'home',
    order: 4
  },
  {
    key: 'stats_events_label',
    type: 'text',
    value: 'Événements Organisés',
    defaultValue: 'Événements Organisés',
    description: 'Label pour le nombre d\'événements',
    category: 'stats',
    page: 'home',
    order: 5
  },
  {
    key: 'stats_connections_number',
    type: 'number',
    value: '5600',
    defaultValue: '5600',
    description: 'Nombre de connexions créées',
    category: 'stats',
    page: 'home',
    order: 6
  },
  {
    key: 'stats_connections_label',
    type: 'text',
    value: 'Connexions Créées',
    defaultValue: 'Connexions Créées',
    description: 'Label pour le nombre de connexions',
    category: 'stats',
    page: 'home',
    order: 7
  },
  {
    key: 'stats_regions_number',
    type: 'number',
    value: '25',
    defaultValue: '25',
    description: 'Nombre de régions représentées',
    category: 'stats',
    page: 'home',
    order: 8
  },
  {
    key: 'stats_regions_label',
    type: 'text',
    value: 'Régions Représentées',
    defaultValue: 'Régions Représentées',
    description: 'Label pour le nombre de régions',
    category: 'stats',
    page: 'home',
    order: 9
  },

  // === FOOTER ===
  {
    key: 'footer_company_name',
    type: 'text',
    value: 'BreizhTeam Connections',
    defaultValue: 'BreizhTeam Connections',
    description: 'Nom de l\'entreprise dans le footer',
    category: 'footer',
    page: 'global',
    order: 1
  },
  {
    key: 'footer_description',
    type: 'rich_text',
    value: 'Plateforme de réseau d\'entrepreneurs connectant la communauté bretonne et internationale.',
    defaultValue: 'Plateforme de réseau d\'entrepreneurs connectant la communauté bretonne et internationale.',
    description: 'Description de l\'entreprise dans le footer',
    category: 'footer',
    page: 'global',
    order: 2
  },
  {
    key: 'footer_copyright',
    type: 'text',
    value: 'BreizhTeam Connections. Tous droits réservés.',
    defaultValue: 'BreizhTeam Connections. Tous droits réservés.',
    description: 'Copyright dans le footer',
    category: 'footer',
    page: 'global',
    order: 3
  },
  {
    key: 'footer_navigation_title',
    type: 'text',
    value: 'Navigation',
    defaultValue: 'Navigation',
    description: 'Titre de la section navigation du footer',
    category: 'footer',
    page: 'global',
    order: 4
  },
  {
    key: 'footer_support_title',
    type: 'text',
    value: 'Support',
    defaultValue: 'Support',
    description: 'Titre de la section support du footer',
    category: 'footer',
    page: 'global',
    order: 5
  },

  // === AUTH PAGES ===
  {
    key: 'login_title',
    type: 'text',
    value: 'Se connecter à BreizhTeam',
    defaultValue: 'Se connecter à BreizhTeam',
    description: 'Titre de la page de connexion',
    category: 'auth',
    page: 'login',
    order: 1
  },
  {
    key: 'login_subtitle',
    type: 'text',
    value: 'Accédez à votre espace communautaire',
    defaultValue: 'Accédez à votre espace communautaire',
    description: 'Sous-titre de la page de connexion',
    category: 'auth',
    page: 'login',
    order: 2
  },
  {
    key: 'register_title',
    type: 'text',
    value: 'Rejoindre BreizhTeam',
    defaultValue: 'Rejoindre BreizhTeam',
    description: 'Titre de la page d\'inscription',
    category: 'auth',
    page: 'register',
    order: 1
  },
  {
    key: 'register_subtitle',
    type: 'text',
    value: 'Créez votre compte et intégrez la communauté',
    defaultValue: 'Créez votre compte et intégrez la communauté',
    description: 'Sous-titre de la page d\'inscription',
    category: 'auth',
    page: 'register',
    order: 2
  },

  // === PAGES INTERNES ===
  {
    key: 'members_page_title',
    type: 'text',
    value: 'Les Membres de BreizhTeam',
    defaultValue: 'Les Membres de BreizhTeam',
    description: 'Titre de la page membres',
    category: 'content',
    page: 'members',
    order: 1
  },
  {
    key: 'members_page_description',
    type: 'rich_text',
    value: 'Découvrez les entrepreneurs, créateurs et innovateurs qui composent notre communauté bretonne.',
    defaultValue: 'Découvrez les entrepreneurs, créateurs et innovateurs qui composent notre communauté bretonne.',
    description: 'Description de la page membres',
    category: 'content',
    page: 'members',
    order: 2
  },
  {
    key: 'events_page_title',
    type: 'text',
    value: 'Nos Événements',
    defaultValue: 'Nos Événements',
    description: 'Titre de la page événements',
    category: 'content',
    page: 'events',
    order: 1
  },
  {
    key: 'events_page_description',
    type: 'rich_text',
    value: 'Participez aux rencontres qui façonnent l\'avenir du networking en Bretagne.',
    defaultValue: 'Participez aux rencontres qui façonnent l\'avenir du networking en Bretagne.',
    description: 'Description de la page événements',
    category: 'content',
    page: 'events',
    order: 2
  },
  {
    key: 'venues_page_title',
    type: 'text',
    value: 'Nos Lieux Partenaires',
    defaultValue: 'Nos Lieux Partenaires',
    description: 'Titre de la page lieux',
    category: 'content',
    page: 'venues',
    order: 1
  },
  {
    key: 'venues_page_description',
    type: 'rich_text',
    value: 'Explorez les espaces emblématiques qui accueillent nos événements à travers la Bretagne.',
    defaultValue: 'Explorez les espaces emblématiques qui accueillent nos événements à travers la Bretagne.',
    description: 'Description de la page lieux',
    category: 'content',
    page: 'venues',
    order: 2
  },

  // === NAVIGATEURS D'AFFAIRES ===
  {
    key: 'navigateurs_title',
    type: 'text',
    value: 'Les Navigateurs d\'Affaires',
    defaultValue: 'Les Navigateurs d\'Affaires',
    description: 'Titre de la page Navigateurs d\'Affaires',
    category: 'content',
    page: 'navigateurs-affaires',
    order: 1
  },
  {
    key: 'navigateurs_description',
    type: 'rich_text',
    value: 'Découvrez les capitaines d\'industrie qui guident la communauté bretonne vers de nouveaux horizons économiques.',
    defaultValue: 'Découvrez les capitaines d\'industrie qui guident la communauté bretonne vers de nouveaux horizons économiques.',
    description: 'Description de la page Navigateurs d\'Affaires',
    category: 'content',
    page: 'navigateurs-affaires',
    order: 2
  },

  // === PHARES DU NETWORKING ===
  {
    key: 'phares_title',
    type: 'text',
    value: 'Les Phares du Networking',
    defaultValue: 'Les Phares du Networking',
    description: 'Titre de la page Phares du Networking',
    category: 'content',
    page: 'phares-networking',
    order: 1
  },
  {
    key: 'phares_description',
    type: 'rich_text',
    value: 'Rencontrez les figures emblématiques qui illuminent le paysage entrepreneurial breton par leur expertise et leur réseau.',
    defaultValue: 'Rencontrez les figures emblématiques qui illuminent le paysage entrepreneurial breton par leur expertise et leur réseau.',
    description: 'Description de la page Phares du Networking',
    category: 'content',
    page: 'phares-networking',
    order: 2
  },

  // === MESSAGES / NOTIFICATIONS ===
  {
    key: 'welcome_message',
    type: 'text',
    value: 'Bienvenue dans la communauté BreizhTeam !',
    defaultValue: 'Bienvenue dans la communauté BreizhTeam !',
    description: 'Message de bienvenue pour nouveaux membres',
    category: 'messages',
    page: 'global',
    order: 1
  },
  {
    key: 'success_registration',
    type: 'text',
    value: 'Inscription réussie ! Bienvenue chez BreizhTeam.',
    defaultValue: 'Inscription réussie ! Bienvenue chez BreizhTeam.',
    description: 'Message de succès après inscription',
    category: 'messages',
    page: 'global',
    order: 2
  },
  {
    key: 'error_generic',
    type: 'text',
    value: 'Une erreur est survenue. Veuillez réessayer.',
    defaultValue: 'Une erreur est survenue. Veuillez réessayer.',
    description: 'Message d\'erreur générique',
    category: 'messages',
    page: 'global',
    order: 3
  }
]

export async function initializeCompleteContent() {
  console.log('🚀 Initialisation complète du contenu BreizhTeam...')
  console.log(`📝 ${defaultContent.length} éléments de contenu à créer`)

  let created = 0
  let errors = 0

  for (const content of defaultContent) {
    try {
      await contentService.createContent(content)
      created++
      console.log(`✅ Créé: ${content.key} (${content.category}/${content.page})`)
    } catch (error) {
      errors++
      console.error(`❌ Erreur pour ${content.key}:`, error)
    }
  }

  console.log('\n📊 Résumé de l\'initialisation:')
  console.log(`✅ Créés: ${created}/${defaultContent.length}`)
  console.log(`❌ Erreurs: ${errors}`)

  if (errors === 0) {
    console.log('\n🎉 Initialisation complète réussie !')
    console.log('🔧 Vous pouvez maintenant utiliser le panneau de debug (Ctrl+Shift+D)')
    console.log('📝 Ou aller sur /content-manager pour éditer le contenu')
  } else {
    console.log('\n⚠️ Initialisation partiellement réussie')
    console.log('🔍 Vérifiez les erreurs ci-dessus')
  }
}

// Fonction pour lister tous les contenus disponibles
export function listAvailableContent() {
  console.log('📋 Contenu disponible pour modification:')
  
  const categories = [...new Set(defaultContent.map(c => c.category))]
  
  categories.forEach(category => {
    console.log(`\n📁 ${category.toUpperCase()}:`)
    defaultContent
      .filter(c => c.category === category)
      .forEach(c => {
        console.log(`  • ${c.key}: ${c.description}`)
      })
  })
}

// Export pour utilisation depuis la console
if (typeof window !== 'undefined') {
  (window as any).initBreizhContent = initializeCompleteContent
  (window as any).listBreizhContent = listAvailableContent
}