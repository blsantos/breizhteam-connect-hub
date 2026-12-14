<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header Section -->
    <section class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="text-center">
          <h1 class="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Applications Breizhteam
          </h1>
          <p class="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Découvrez nos outils et applications pour développer votre activité
          </p>
        </div>
      </div>
    </section>

    <!-- Apps Grid -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <!-- App Card Template -->
          <div
            v-for="app in apps"
            :key="app.id"
            class="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden group"
          >
            <div class="p-6">
              <!-- App Icon -->
              <div class="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full"
                   :class="app.iconBg">
                <component :is="app.icon" class="w-8 h-8" :class="app.iconColor" />
              </div>
              
              <!-- App Info -->
              <h3 class="text-xl font-semibold text-gray-900 text-center mb-2">
                {{ app.name }}
              </h3>
              <p class="text-gray-600 text-center mb-4">
                {{ app.description }}
              </p>
              
              <!-- App Status -->
              <div class="flex justify-center mb-4">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                  :class="getStatusClass(app.status)"
                >
                  {{ getStatusLabel(app.status) }}
                </span>
              </div>
              
              <!-- Action Button -->
              <div class="text-center">
                <button
                  v-if="app.status === 'available'"
                  @click="openApp(app)"
                  class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors duration-200"
                >
                  Ouvrir l'application
                  <ArrowTopRightOnSquareIcon class="ml-2 h-4 w-4" />
                </button>
                <button
                  v-else-if="app.status === 'coming_soon'"
                  disabled
                  class="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-500 bg-gray-50 cursor-not-allowed"
                >
                  Bientôt disponible
                  <ClockIcon class="ml-2 h-4 w-4" />
                </button>
                <button
                  v-else
                  @click="requestAccess(app)"
                  class="inline-flex items-center px-4 py-2 border border-primary-600 text-sm font-medium rounded-md text-primary-600 hover:bg-primary-50 transition-colors duration-200"
                >
                  Demander l'accès
                  <EnvelopeIcon class="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Filter -->
    <section class="py-8 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">
            Filtrer par catégorie
          </h2>
          <div class="flex flex-wrap justify-center gap-4">
            <button
              v-for="category in categories"
              :key="category"
              @click="filterByCategory(category)"
              class="px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200"
              :class="selectedCategory === category 
                ? 'bg-primary-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'"
            >
              {{ category }}
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { 
  ArrowTopRightOnSquareIcon,
  ClockIcon,
  EnvelopeIcon,
  ChartBarIcon,
  UserGroupIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  CogIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  BanknotesIcon
} from '@heroicons/vue/24/outline'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()

interface App {
  id: string
  name: string
  description: string
  status: 'available' | 'coming_soon' | 'beta'
  category: string
  url?: string
  icon: any
  iconBg: string
  iconColor: string
}

const selectedCategory = ref('Tous')

const apps = ref<App[]>([
  {
    id: 'analytics',
    name: 'Analytics Pro',
    description: 'Analysez vos performances et optimisez votre activité avec des données en temps réel.',
    status: 'available',
    category: 'Analytics',
    url: 'https://analytics.breizhteam.com',
    icon: ChartBarIcon,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600'
  },
  {
    id: 'crm',
    name: 'CRM Connect',
    description: 'Gérez vos contacts et relations clients de manière efficace.',
    status: 'available',
    category: 'Business',
    url: 'https://crm.breizhteam.com',
    icon: UserGroupIcon,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600'
  },
  {
    id: 'events',
    name: 'Event Manager',
    description: 'Organisez et gérez vos événements communautaires.',
    status: 'available',
    category: 'Events',
    url: '/events',
    icon: CalendarDaysIcon,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600'
  },
  {
    id: 'chat',
    name: 'Team Chat',
    description: 'Communiquez en temps réel avec votre équipe et les membres.',
    status: 'beta',
    category: 'Communication',
    url: '/messages',
    icon: ChatBubbleLeftRightIcon,
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600'
  },
  {
    id: 'docs',
    name: 'Documents Hub',
    description: 'Partagez et collaborez sur vos documents professionnels.',
    status: 'coming_soon',
    category: 'Productivity',
    icon: DocumentTextIcon,
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600'
  },
  {
    id: 'admin',
    name: 'Admin Panel',
    description: 'Interface d\'administration pour gérer la plateforme.',
    status: 'available',
    category: 'Tools',
    url: '/admin',
    icon: CogIcon,
    iconBg: 'bg-gray-100',
    iconColor: 'text-gray-600'
  },
  {
    id: 'security',
    name: 'Security Center',
    description: 'Gérez la sécurité et les permissions de votre organisation.',
    status: 'beta',
    category: 'Security',
    icon: ShieldCheckIcon,
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600'
  },
  {
    id: 'global',
    name: 'Global Connect',
    description: 'Connectez-vous avec des partenaires internationaux.',
    status: 'available',
    category: 'Business',
    url: 'https://global.breizhteam.com',
    icon: GlobeAltIcon,
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-600'
  },
  {
    id: 'finance',
    name: 'Finance Tracker',
    description: 'Suivez vos finances et transactions commerciales.',
    status: 'coming_soon',
    category: 'Finance',
    icon: BanknotesIcon,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600'
  }
])

const categories = computed(() => {
  const cats = ['Tous', ...new Set(apps.value.map(app => app.category))]
  return cats
})

const filteredApps = computed(() => {
  if (selectedCategory.value === 'Tous') {
    return apps.value
  }
  return apps.value.filter(app => app.category === selectedCategory.value)
})

const getStatusClass = (status: string) => {
  switch (status) {
    case 'available':
      return 'bg-green-100 text-green-800'
    case 'beta':
      return 'bg-yellow-100 text-yellow-800'
    case 'coming_soon':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'available':
      return 'Disponible'
    case 'beta':
      return 'Bêta'
    case 'coming_soon':
      return 'Bientôt'
    default:
      return 'Inconnu'
  }
}

const filterByCategory = (category: string) => {
  selectedCategory.value = category
}

const openApp = (app: App) => {
  if (app.url) {
    if (app.url.startsWith('http')) {
      // External link
      window.open(app.url, '_blank')
    } else {
      // Internal route
      window.location.href = app.url
    }
  }
}

const requestAccess = (app: App) => {
  appStore.setNotification({
    type: 'info',
    message: `Demande d'accès envoyée pour ${app.name}. Nous vous contacterons bientôt.`
  })
}
</script>