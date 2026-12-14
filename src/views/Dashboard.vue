<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Welcome Section -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">
        Bonjour {{ user?.name || 'Membre' }} !
      </h1>
      <p class="mt-2 text-gray-600">
        Bienvenue sur votre tableau de bord Breizhteam Connections
      </p>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <UsersIcon class="h-8 w-8 text-primary-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Membres connectés</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.totalMembers }}</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <CalendarDaysIcon class="h-8 w-8 text-primary-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Événements à venir</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.upcomingEvents }}</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <ChatBubbleLeftRightIcon class="h-8 w-8 text-primary-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Messages non lus</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.unreadMessages }}</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <MapPinIcon class="h-8 w-8 text-primary-600" />
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-500">Lieux partenaires</p>
            <p class="text-2xl font-semibold text-gray-900">{{ stats.partnerVenues }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Recent Activity -->
      <div class="card">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-semibold text-gray-900">Activité récente</h2>
          <router-link to="/members" class="text-sm text-primary-600 hover:text-primary-500">
            Voir tout
          </router-link>
        </div>
        
        <div class="space-y-4">
          <div v-for="activity in recentActivity" :key="activity.id" class="flex items-center space-x-3">
            <div class="flex-shrink-0">
              <div class="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                <component :is="activity.icon" class="h-4 w-4 text-primary-600" />
              </div>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm text-gray-900">{{ activity.description }}</p>
              <p class="text-xs text-gray-500">{{ activity.time }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Upcoming Events -->
      <div class="card">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-semibold text-gray-900">Événements à venir</h2>
          <router-link to="/events" class="text-sm text-primary-600 hover:text-primary-500">
            Voir tout
          </router-link>
        </div>
        
        <div class="space-y-4">
          <div v-for="event in upcomingEvents" :key="event.id" class="flex items-center space-x-3">
            <div class="flex-shrink-0">
              <div class="h-12 w-12 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                <span class="text-sm font-semibold text-white">{{ event.date.split(' ')[0] }}</span>
              </div>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 truncate">{{ event.title }}</p>
              <p class="text-xs text-gray-500">{{ event.date }} • {{ event.location }}</p>
              <p class="text-xs text-gray-500">{{ event.participants }} participants</p>
            </div>
            <div class="flex-shrink-0">
              <router-link
                :to="`/events/${event.id}`"
                class="text-xs text-primary-600 hover:text-primary-500 font-medium"
              >
                Détails
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="mt-8">
      <h2 class="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h2>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <router-link
          to="/members"
          class="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors duration-200 text-center group"
        >
          <UsersIcon class="h-8 w-8 mx-auto text-gray-400 group-hover:text-primary-500 mb-2" />
          <p class="text-sm font-medium text-gray-900 group-hover:text-primary-700">Voir les membres</p>
        </router-link>
        
        <router-link
          to="/events"
          class="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors duration-200 text-center group"
        >
          <CalendarDaysIcon class="h-8 w-8 mx-auto text-gray-400 group-hover:text-primary-500 mb-2" />
          <p class="text-sm font-medium text-gray-900 group-hover:text-primary-700">Créer un événement</p>
        </router-link>
        
        <router-link
          to="/messages"
          class="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors duration-200 text-center group"
        >
          <ChatBubbleLeftRightIcon class="h-8 w-8 mx-auto text-gray-400 group-hover:text-primary-500 mb-2" />
          <p class="text-sm font-medium text-gray-900 group-hover:text-primary-700">Envoyer un message</p>
        </router-link>
        
        <router-link
          to="/profile"
          class="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors duration-200 text-center group"
        >
          <UserCircleIcon class="h-8 w-8 mx-auto text-gray-400 group-hover:text-primary-500 mb-2" />
          <p class="text-sm font-medium text-gray-900 group-hover:text-primary-700">Mon profil</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { 
  UsersIcon, 
  CalendarDaysIcon, 
  ChatBubbleLeftRightIcon, 
  MapPinIcon,
  UserCircleIcon,
  UserPlusIcon,
  PlusCircleIcon,
  BellIcon
} from '@heroicons/vue/24/outline'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const user = computed(() => authStore.user)

// Mock data - in a real app, this would come from the API
const stats = ref({
  totalMembers: 45,
  upcomingEvents: 3,
  unreadMessages: 7,
  partnerVenues: 12
})

const recentActivity = ref([
  {
    id: 1,
    description: 'Nouveau membre rejoint: Maria Silva',
    time: 'Il y a 2 heures',
    icon: UserPlusIcon
  },
  {
    id: 2,
    description: 'Événement "Networking Saint-Malo" créé',
    time: 'Il y a 4 heures',
    icon: PlusCircleIcon
  },
  {
    id: 3,
    description: '5 nouveaux messages dans le groupe',
    time: 'Il y a 6 heures',
    icon: ChatBubbleLeftRightIcon
  },
  {
    id: 4,
    description: 'Rappel: Événement demain à 18h',
    time: 'Il y a 1 jour',
    icon: BellIcon
  }
])

const upcomingEvents = ref([
  {
    id: 1,
    title: 'Networking Saint-Malo',
    date: '25 Juillet 18:00',
    location: 'Café des Remparts',
    participants: 15
  },
  {
    id: 2,
    title: 'Conférence Business',
    date: '28 Juillet 14:00',
    location: 'Centre des Congrès',
    participants: 32
  },
  {
    id: 3,
    title: 'Apéro Entrepreneurs',
    date: '30 Juillet 19:30',
    location: 'Bar Le Central',
    participants: 8
  }
])

onMounted(() => {
  // In a real app, you would fetch user-specific data here
  console.log('Dashboard mounted for user:', user.value?.name)
})
</script>