import { ref, computed, onMounted } from 'vue'
import { contentService, type ContentBlock } from '@/services/content'

// Global content store
const contentStore = ref<ContentBlock[]>([])
const contentLoading = ref(false)
const lastContentLoad = ref(0)
const CACHE_DURATION = 2 * 60 * 1000 // 2 minutes

export function useContent() {
  // Load content from service
  const loadContent = async (forceRefresh = false) => {
    if (!forceRefresh && contentStore.value.length > 0 && 
        (Date.now() - lastContentLoad.value) < CACHE_DURATION) {
      return contentStore.value
    }

    contentLoading.value = true
    try {
      const content = await contentService.getContent()
      contentStore.value = content
      lastContentLoad.value = Date.now()
      return content
    } catch (error) {
      console.error('Error loading content:', error)
      return contentStore.value
    } finally {
      contentLoading.value = false
    }
  }

  // Get content by key
  const getContent = (key: string, defaultValue: string = '') => {
    return computed(() => {
      const content = contentStore.value.find(c => c.key === key)
      return content?.value || defaultValue
    })
  }

  // Get content object by key (for accessing metadata)
  const getContentBlock = (key: string) => {
    return computed(() => {
      return contentStore.value.find(c => c.key === key) || null
    })
  }

  // Get content by page
  const getPageContent = (page: string) => {
    return computed(() => {
      return contentStore.value
        .filter(c => c.page === page)
        .sort((a, b) => a.order - b.order)
    })
  }

  // Get content by category
  const getCategoryContent = (category: string) => {
    return computed(() => {
      return contentStore.value
        .filter(c => c.category === category)
        .sort((a, b) => a.order - b.order)
    })
  }

  // Get content by category and page
  const getSectionContent = (page: string, category: string) => {
    return computed(() => {
      return contentStore.value
        .filter(c => c.page === page && c.category === category)
        .sort((a, b) => a.order - b.order)
    })
  }

  // Refresh content from server
  const refreshContent = async () => {
    return await loadContent(true)
  }

  // Helper to get all content as reactive reference
  const allContent = computed(() => contentStore.value)

  // Loading state
  const isLoading = computed(() => contentLoading.value)

  return {
    // Methods
    loadContent,
    refreshContent,
    
    // Content getters
    getContent,
    getContentBlock,
    getPageContent,
    getCategoryContent,
    getSectionContent,
    
    // State
    allContent,
    isLoading
  }
}

// Specific composables for different types of content
export function useHeroContent() {
  const { getContent, getSectionContent } = useContent()
  
  return {
    title: getContent('hero_title', 'Bienvenue sur BreizhTeam Connections'),
    subtitle: getContent('hero_subtitle', 'Là où le réseautage prend une nouvelle dimension'),
    description: getContent('hero_description', 'Plongez au cœur de BreizhTeam Connections...'),
    allHeroContent: getSectionContent('home', 'hero')
  }
}

export function useFeaturesContent() {
  const { getContent, getSectionContent } = useContent()
  
  return {
    title: getContent('features_title', 'Notre Communauté'),
    subtitle: getContent('features_subtitle', 'Trois piliers pour un réseautage authentique et efficace'),
    membersTitle: getContent('members_title', 'Les Membres'),
    membersDescription: getContent('members_description', 'Rejoignez une communauté d\'esprits avant-gardistes...'),
    venuesTitle: getContent('venues_title', 'Les Hôtes'),
    venuesDescription: getContent('venues_description', 'Découvrez les lieux emblématiques...'),
    eventsTitle: getContent('events_title', 'Les Événements'),
    eventsDescription: getContent('events_description', 'Participez à nos rencontres mensuelles...'),
    allFeaturesContent: getSectionContent('home', 'features')
  }
}

export function useStatsContent() {
  const { getContent, getSectionContent } = useContent()
  
  return {
    title: getContent('stats_title', 'Notre Impact'),
    members: getContent('stats_members', '1250'),
    events: getContent('stats_events', '180'),
    connections: getContent('stats_connections', '5600'),
    countries: getContent('stats_countries', '25'),
    allStatsContent: getSectionContent('home', 'stats')
  }
}

export function useCtaContent() {
  const { getContent, getSectionContent } = useContent()
  
  return {
    title: getContent('cta_title', 'Prêt à développer votre réseau ?'),
    subtitle: getContent('cta_subtitle', 'Rejoignez-nous dès maintenant.'),
    description: getContent('cta_description', 'Commencez à créer des opportunités d\'affaires dès aujourd\'hui'),
    buttonText: getContent('cta_button_text', 'S\'inscrire gratuitement'),
    allCtaContent: getSectionContent('home', 'cta')
  }
}

// Auto-loader composable for pages
export function usePageContent(pageName: string) {
  const { loadContent, getPageContent } = useContent()
  
  const pageContent = getPageContent(pageName)
  
  // Auto-load content when composable is used
  onMounted(async () => {
    await loadContent()
  })
  
  return {
    content: pageContent,
    loadContent
  }
}