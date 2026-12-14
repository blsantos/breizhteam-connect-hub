<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Administration Breizhteam Connections</h1>
      <p class="mt-2 text-sm text-gray-600">
        Gérez les membres, événements, lieux partenaires et paramètres de la plateforme
      </p>
    </div>

    <!-- Navigation des onglets -->
    <div class="mb-8">
      <div class="border-b border-gray-200">
        <nav class="-mb-px flex space-x-8" aria-label="Tabs">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              activeTab === tab.id
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
              'whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center'
            ]"
            v-show="hasTabPermission(tab.permission)"
          >
            <component :is="tab.icon" class="h-5 w-5 mr-2" />
            {{ tab.name }}
            <span v-if="tab.badge" class="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs font-medium">
              {{ tab.badge }}
            </span>
          </button>
        </nav>
      </div>
    </div>

    <!-- Contenu des onglets -->
    <div class="min-h-96">
      <!-- Dashboard / Vue d'ensemble -->
      <div v-if="activeTab === 'dashboard'">
        <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <!-- Statistiques générales -->
          <div class="lg:col-span-3">
            <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div class="bg-white overflow-hidden shadow rounded-lg">
                <div class="p-5">
                  <div class="flex items-center">
                    <div class="flex-shrink-0">
                      <UsersIcon class="h-6 w-6 text-blue-400" />
                    </div>
                    <div class="ml-5 w-0 flex-1">
                      <dl>
                        <dt class="text-sm font-medium text-gray-500 truncate">Membres actifs</dt>
                        <dd class="text-lg font-medium text-gray-900">{{ stats.activeMembers }}</dd>
                      </dl>
                    </div>
                  </div>
                  <div class="mt-3">
                    <div class="text-sm text-green-600">+{{ stats.newMembersThisMonth }} ce mois</div>
                  </div>
                </div>
              </div>

              <div class="bg-white overflow-hidden shadow rounded-lg">
                <div class="p-5">
                  <div class="flex items-center">
                    <div class="flex-shrink-0">
                      <CalendarIcon class="h-6 w-6 text-green-400" />
                    </div>
                    <div class="ml-5 w-0 flex-1">
                      <dl>
                        <dt class="text-sm font-medium text-gray-500 truncate">Événements à venir</dt>
                        <dd class="text-lg font-medium text-gray-900">{{ stats.upcomingEvents }}</dd>
                      </dl>
                    </div>
                  </div>
                  <div class="mt-3">
                    <div class="text-sm text-blue-600">{{ stats.totalParticipants }} inscrits</div>
                  </div>
                </div>
              </div>

              <div class="bg-white overflow-hidden shadow rounded-lg">
                <div class="p-5">
                  <div class="flex items-center">
                    <div class="flex-shrink-0">
                      <MapPinIcon class="h-6 w-6 text-purple-400" />
                    </div>
                    <div class="ml-5 w-0 flex-1">
                      <dl>
                        <dt class="text-sm font-medium text-gray-500 truncate">Lieux partenaires</dt>
                        <dd class="text-lg font-medium text-gray-900">{{ stats.venues }}</dd>
                      </dl>
                    </div>
                  </div>
                  <div class="mt-3">
                    <div class="text-sm text-purple-600">{{ stats.activeVenues }} actifs</div>
                  </div>
                </div>
              </div>

              <div class="bg-white overflow-hidden shadow rounded-lg">
                <div class="p-5">
                  <div class="flex items-center">
                    <div class="flex-shrink-0">
                      <CurrencyEuroIcon class="h-6 w-6 text-yellow-400" />
                    </div>
                    <div class="ml-5 w-0 flex-1">
                      <dl>
                        <dt class="text-sm font-medium text-gray-500 truncate">Cotisations</dt>
                        <dd class="text-lg font-medium text-gray-900">{{ stats.monthlyRevenue }}€</dd>
                      </dl>
                    </div>
                  </div>
                  <div class="mt-3">
                    <div class="text-sm text-yellow-600">{{ stats.pendingPayments }} en attente</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Actions rapides -->
          <div class="bg-white shadow rounded-lg p-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Actions rapides</h3>
            <div class="space-y-3">
              <button @click="activeTab = 'events'" class="w-full btn btn-primary btn-sm">
                <PlusIcon class="h-4 w-4 mr-2" />
                Créer un événement
              </button>
              <button @click="activeTab = 'members'" class="w-full btn btn-secondary btn-sm">
                <UserPlusIcon class="h-4 w-4 mr-2" />
                Ajouter un membre
              </button>
              <button @click="sendNewsletter" class="w-full btn btn-secondary btn-sm">
                <EnvelopeIcon class="h-4 w-4 mr-2" />
                Envoyer newsletter
              </button>
            </div>
          </div>

          <!-- Membres récents -->
          <div class="bg-white shadow rounded-lg p-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Nouveaux membres</h3>
            <div class="space-y-3">
              <div v-for="member in recentMembers" :key="member.id" class="flex items-center space-x-3">
                <div class="flex-shrink-0">
                  <img v-if="member.avatar" class="h-8 w-8 rounded-full" :src="member.avatar" :alt="member.name">
                  <div v-else class="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
                    <UserIcon class="h-4 w-4 text-gray-600" />
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-gray-900">{{ member.name }}</p>
                  <p class="text-xs text-gray-500">{{ member.company }}</p>
                </div>
              </div>
            </div>
            <div class="mt-4">
              <button @click="activeTab = 'members'" class="text-sm text-primary-600 hover:text-primary-500">
                Voir tous les membres →
              </button>
            </div>
          </div>

          <!-- Activité récente -->
          <div class="bg-white shadow rounded-lg p-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Activité récente</h3>
            <div class="space-y-3">
              <div v-for="activity in recentActivity" :key="activity.id" class="flex items-start space-x-3">
                <div class="flex-shrink-0">
                  <div class="h-6 w-6 rounded-full flex items-center justify-center" :class="getActivityColor(activity.type)">
                    <component :is="getActivityIcon(activity.type)" class="h-3 w-3" />
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm text-gray-900">{{ activity.description }}</p>
                  <p class="text-xs text-gray-500">{{ formatTime(activity.timestamp) }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Gestion des membres -->
      <MemberManagement v-if="activeTab === 'members'" />

      <!-- Gestion des événements -->
      <EventManagement v-if="activeTab === 'events'" />

      <!-- Gestion des lieux -->
      <VenueManagement v-if="activeTab === 'venues'" />

      <!-- Communications -->
      <div v-if="activeTab === 'communications'" class="space-y-6">
        <div class="bg-white shadow rounded-lg p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Centre de communication</h3>
          <p class="text-gray-600">Gérez les newsletters, notifications et communications avec les membres.</p>
          <div class="mt-4 text-center py-8">
            <EnvelopeIcon class="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <p class="text-gray-500">Module de communication en cours de développement</p>
          </div>
        </div>
      </div>

      <!-- Rapports -->
      <div v-if="activeTab === 'reports'" class="space-y-6">
        <div class="bg-white shadow rounded-lg p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Rapports et analyses</h3>
          <p class="text-gray-600">Consultez les statistiques détaillées et exportez les données.</p>
          <div class="mt-4 text-center py-8">
            <ChartBarIcon class="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <p class="text-gray-500">Module de rapports en cours de développement</p>
          </div>
        </div>
      </div>

      <!-- Prospection CRM -->
      <div v-if="activeTab === 'prospection'">
        <ProspectionCRM />
      </div>

      <!-- Gestion du Contenu -->
      <div v-if="activeTab === 'content'" class="space-y-6">
        <div class="bg-white shadow rounded-lg p-6">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 class="text-lg font-medium text-gray-900">Gestion du Contenu</h3>
              <p class="text-gray-600">Modifiez les textes, images et autres éléments du site</p>
            </div>
            <router-link
              to="/content-manager"
              class="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <DocumentIcon class="h-5 w-5 mr-2" />
              Ouvrir l'éditeur
            </router-link>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div class="bg-gray-50 rounded-lg p-4">
              <DocumentIcon class="h-8 w-8 text-primary-600 mb-2" />
              <h4 class="font-medium text-gray-900">Contenu dynamique</h4>
              <p class="text-sm text-gray-600 mt-1">
                Modifiez tous les textes de votre site sans toucher au code
              </p>
            </div>
            
            <div class="bg-gray-50 rounded-lg p-4">
              <CogIcon class="h-8 w-8 text-green-600 mb-2" />
              <h4 class="font-medium text-gray-900">Temps réel</h4>
              <p class="text-sm text-gray-600 mt-1">
                Les modifications sont appliquées instantanément
              </p>
            </div>
            
            <div class="bg-gray-50 rounded-lg p-4">
              <UserIcon class="h-8 w-8 text-blue-600 mb-2" />
              <h4 class="font-medium text-gray-900">Multi-utilisateur</h4>
              <p class="text-sm text-gray-600 mt-1">
                Collaborez en équipe sur le contenu
              </p>
            </div>
          </div>

          <div class="mt-6 bg-blue-50 border border-blue-200 rounded-md p-4">
            <div class="flex">
              <div class="flex-shrink-0">
                <DocumentIcon class="h-5 w-5 text-blue-400" />
              </div>
              <div class="ml-3">
                <h3 class="text-sm font-medium text-blue-800">
                  Système de gestion de contenu intégré
                </h3>
                <div class="mt-2 text-sm text-blue-700">
                  <p>
                    Le CMS permet de modifier facilement tous les contenus textuels et visuels 
                    de la plateforme sans nécessiter de compétences techniques.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Paramètres -->
      <div v-if="activeTab === 'settings'" class="space-y-6">
        <div class="bg-white shadow rounded-lg p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Paramètres de la plateforme</h3>
          <p class="text-gray-600">Configurez les paramètres généraux, les rôles et les permissions.</p>
          <div class="mt-4 text-center py-8">
            <CogIcon class="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <p class="text-gray-500">Module de paramètres en cours de développement</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { breizhteamService } from '@/services/breizhteam'
import MemberManagement from '@/components/admin/MemberManagement.vue'
import EventManagement from '@/components/admin/EventManagement.vue'
import VenueManagement from '@/components/admin/VenueManagement.vue'
import ProspectionCRM from '@/components/admin/ProspectionCRM.vue'
import {
  UsersIcon,
  CalendarIcon,
  MapPinIcon,
  CurrencyEuroIcon,
  PlusIcon,
  UserPlusIcon,
  EnvelopeIcon,
  UserIcon,
  ChartBarIcon,
  CogIcon,
  Squares2X2Icon,
  ChatBubbleLeftRightIcon,
  DocumentIcon,
  BuildingStorefrontIcon
} from '@heroicons/vue/24/outline'

const authStore = useAuthStore()
const activeTab = ref('dashboard')

const tabs = [
  { id: 'dashboard', name: 'Tableau de bord', icon: Squares2X2Icon, permission: 'canAccessAdmin' },
  { id: 'members', name: 'Membres', icon: UsersIcon, permission: 'canViewMembers', badge: '43' },
  { id: 'events', name: 'Événements', icon: CalendarIcon, permission: 'canCreateEvents', badge: '3' },
  { id: 'venues', name: 'Lieux', icon: MapPinIcon, permission: 'canManageVenues' },
  { id: 'communications', name: 'Communications', icon: ChatBubbleLeftRightIcon, permission: 'canBroadcastMessages' },
  { id: 'prospection', name: 'Prospection CRM', icon: BuildingStorefrontIcon, permission: 'canAccessAdmin' },
  { id: 'content', name: 'Gestion du Contenu', icon: DocumentIcon, permission: 'canAccessAdmin' },
  { id: 'reports', name: 'Rapports', icon: ChartBarIcon, permission: 'canViewReports' },
  { id: 'settings', name: 'Paramètres', icon: CogIcon, permission: 'canManageRoles' }
]

const stats = ref({
  activeMembers: 0,
  newMembersThisMonth: 0,
  upcomingEvents: 0,
  totalParticipants: 0,
  venues: 0,
  activeVenues: 0,
  monthlyRevenue: 0,
  pendingPayments: 0
})

const loadStats = async () => {
  try {
    const statistiques = await breizhteamService.getStatistiques()
    stats.value = {
      activeMembers: statistiques.participantsActifs,
      newMembersThisMonth: statistiques.newMembersThisMonth,
      upcomingEvents: statistiques.evenementsAvenir,
      totalParticipants: statistiques.totalParticipations,
      venues: statistiques.totalHotes,
      activeVenues: statistiques.hotesActifs,
      monthlyRevenue: statistiques.revenusConfirmes,
      pendingPayments: statistiques.depensesEnAttente
    }
  } catch (error) {
    console.error('Error loading stats:', error)
  }
}

const recentMembers = ref([
  { id: 1, name: 'Marie Dubois', company: 'Tech Solutions', avatar: null },
  { id: 2, name: 'Pierre Martin', company: 'Consulting Pro', avatar: null },
  { id: 3, name: 'Sophie Bernard', company: 'Design Studio', avatar: null }
])

const recentActivity = ref([
  { id: 1, type: 'member', description: 'Nouveau membre inscrit: Marie Dubois', timestamp: new Date(Date.now() - 1000 * 60 * 30) },
  { id: 2, type: 'event', description: 'Événement "Networking Breakfast" créé', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2) },
  { id: 3, type: 'payment', description: 'Paiement reçu de Pierre Martin', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4) }
])

const hasTabPermission = (permission: string) => {
  return authStore.hasPermission(permission as any)
}

const getActivityColor = (type: string) => {
  const colors: Record<string, string> = {
    member: 'bg-green-100 text-green-600',
    event: 'bg-blue-100 text-blue-600',
    payment: 'bg-yellow-100 text-yellow-600',
    message: 'bg-purple-100 text-purple-600'
  }
  return colors[type] || 'bg-gray-100 text-gray-600'
}

const getActivityIcon = (type: string) => {
  const icons: Record<string, any> = {
    member: UsersIcon,
    event: CalendarIcon,
    payment: CurrencyEuroIcon,
    message: EnvelopeIcon
  }
  return icons[type] || UserIcon
}

const formatTime = (timestamp: Date) => {
  const now = new Date()
  const diff = now.getTime() - timestamp.getTime()
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor(diff / (1000 * 60))
  
  if (hours > 0) return `il y a ${hours}h`
  if (minutes > 0) return `il y a ${minutes}min`
  return 'À l\'instant'
}

const sendNewsletter = () => {
  activeTab.value = 'communications'
}

onMounted(async () => {
  // Vérifier les permissions d'accès
  if (!authStore.hasPermission('canAccessAdmin')) {
    // Rediriger vers dashboard si pas d'accès admin
    window.location.href = '/dashboard'
    return
  }
  
  // Charger les statistiques
  await loadStats()
})
</script>