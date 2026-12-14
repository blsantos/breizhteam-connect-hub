<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="bg-white shadow rounded-lg p-6">
      <div class="md:flex md:items-center md:justify-between">
        <div class="flex-1 min-w-0">
          <h2 class="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Gestion des Événements
          </h2>
          <p class="mt-1 text-sm text-gray-500">
            Créez et gérez les événements de networking
          </p>
        </div>
        <div class="mt-4 flex md:mt-0 md:ml-4">
          <button 
            v-if="authStore.hasPermission('canCreateEvents')"
            @click="showCreateEventModal = true"
            class="btn btn-primary"
          >
            <PlusIcon class="h-5 w-5 mr-2" />
            Créer un événement
          </button>
        </div>
      </div>
    </div>

    <!-- Statistiques des événements -->
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <CalendarIcon class="h-6 w-6 text-blue-400" />
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Total Événements</dt>
                <dd class="text-lg font-medium text-gray-900">{{ events.length }}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
      
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <CheckCircleIcon class="h-6 w-6 text-green-400" />
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">À venir</dt>
                <dd class="text-lg font-medium text-gray-900">{{ upcomingEvents.length }}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
      
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <UsersIcon class="h-6 w-6 text-purple-400" />
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Participants ce mois</dt>
                <dd class="text-lg font-medium text-gray-900">{{ totalParticipants }}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
      
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <ChartBarIcon class="h-6 w-6 text-yellow-400" />
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Taux de participation</dt>
                <dd class="text-lg font-medium text-gray-900">{{ averageAttendance }}%</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Liste des événements -->
    <div class="bg-white shadow rounded-lg">
      <div class="px-4 py-5 border-b border-gray-200 sm:px-6">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-medium text-gray-900">Événements récents</h3>
          <div class="flex space-x-3">
            <select v-model="filterType" class="input-field text-sm">
              <option value="">Tous les types</option>
              <option value="networking">Networking</option>
              <option value="formation">Formation</option>
              <option value="conference">Conférence</option>
              <option value="social">Social</option>
            </select>
            <select v-model="filterStatus" class="input-field text-sm">
              <option value="">Tous les statuts</option>
              <option value="upcoming">À venir</option>
              <option value="ongoing">En cours</option>
              <option value="completed">Terminé</option>
              <option value="cancelled">Annulé</option>
            </select>
          </div>
        </div>
      </div>
      
      <div class="divide-y divide-gray-200">
        <div v-for="event in filteredEvents" :key="event.id" class="p-6 hover:bg-gray-50">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <div class="flex-shrink-0">
                <div class="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center">
                  <CalendarIcon class="h-6 w-6 text-primary-600" />
                </div>
              </div>
              
              <div class="flex-1 min-w-0">
                <div class="flex items-center space-x-2">
                  <h4 class="text-lg font-medium text-gray-900">{{ event.title }}</h4>
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full" :class="getEventStatusColor(event.status)">
                    {{ getEventStatusText(event.status) }}
                  </span>
                </div>
                
                <div class="mt-1 flex items-center space-x-4 text-sm text-gray-500">
                  <div class="flex items-center">
                    <ClockIcon class="h-4 w-4 mr-1" />
                    {{ formatEventDate(event.date, event.time) }}
                  </div>
                  <div class="flex items-center">
                    <MapPinIcon class="h-4 w-4 mr-1" />
                    {{ event.location || 'En ligne' }}
                  </div>
                  <div class="flex items-center">
                    <UsersIcon class="h-4 w-4 mr-1" />
                    {{ event.participants }} / {{ event.maxParticipants || '∞' }} participants
                  </div>
                </div>
                
                <p class="mt-2 text-sm text-gray-600 line-clamp-2">{{ event.description }}</p>
              </div>
            </div>
            
            <div v-if="authStore.hasPermission('canEditEvents')" class="flex items-center space-x-2">
              <button @click="editEvent(event)" class="btn btn-secondary btn-sm">
                <PencilIcon class="h-4 w-4 mr-1" />
                Modifier
              </button>
              <button @click="viewParticipants(event)" class="btn btn-secondary btn-sm">
                <UsersIcon class="h-4 w-4 mr-1" />
                Participants
              </button>
              <button 
                v-if="authStore.hasPermission('canDeleteEvents')"
                @click="deleteEvent(event)" 
                class="btn btn-danger btn-sm"
              >
                <TrashIcon class="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
        
        <div v-if="filteredEvents.length === 0" class="p-12 text-center">
          <CalendarIcon class="h-12 w-12 mx-auto text-gray-400" />
          <h3 class="mt-4 text-lg font-medium text-gray-900">Aucun événement</h3>
          <p class="mt-2 text-gray-500">
            {{ filterType || filterStatus ? 'Aucun événement ne correspond à vos filtres.' : 'Commencez par créer votre premier événement.' }}
          </p>
          <button 
            v-if="authStore.hasPermission('canCreateEvents') && !filterType && !filterStatus"
            @click="showCreateEventModal = true" 
            class="mt-4 btn btn-primary"
          >
            Créer un événement
          </button>
        </div>
      </div>
    </div>

    <!-- Modal de création d'événement -->
    <div v-if="showCreateEventModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-medium text-gray-900">Créer un nouvel événement</h3>
            <button @click="showCreateEventModal = false" class="text-gray-400 hover:text-gray-600">
              <XMarkIcon class="h-6 w-6" />
            </button>
          </div>
          
          <form @submit.prevent="createEvent" class="space-y-4">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="sm:col-span-2">
                <label class="block text-sm font-medium text-gray-700">Titre de l'événement</label>
                <input v-model="newEvent.title" type="text" required class="input-field" />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700">Date</label>
                <input v-model="newEvent.date" type="date" required class="input-field" />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700">Heure</label>
                <input v-model="newEvent.time" type="time" required class="input-field" />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700">Type</label>
                <select v-model="newEvent.type" required class="input-field">
                  <option value="networking">Networking</option>
                  <option value="formation">Formation</option>
                  <option value="conference">Conférence</option>
                  <option value="social">Social</option>
                </select>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700">Participants max</label>
                <input v-model="newEvent.maxParticipants" type="number" class="input-field" />
              </div>
              
              <div class="sm:col-span-2">
                <label class="block text-sm font-medium text-gray-700">Lieu</label>
                <input v-model="newEvent.location" type="text" class="input-field" />
              </div>
              
              <div class="sm:col-span-2">
                <label class="block text-sm font-medium text-gray-700">Description</label>
                <textarea v-model="newEvent.description" rows="3" class="input-field"></textarea>
              </div>
            </div>
            
            <div class="flex justify-end space-x-3 pt-4">
              <button type="button" @click="showCreateEventModal = false" class="btn btn-secondary">
                Annuler
              </button>
              <button type="submit" class="btn btn-primary">
                Créer l'événement
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import {
  CalendarIcon,
  PlusIcon,
  CheckCircleIcon,
  UsersIcon,
  ChartBarIcon,
  ClockIcon,
  MapPinIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon
} from '@heroicons/vue/24/outline'

const authStore = useAuthStore()

const events = ref<any[]>([])
const loading = ref(false)
const showCreateEventModal = ref(false)
const filterType = ref('')
const filterStatus = ref('')

const newEvent = ref({
  title: '',
  date: '',
  time: '',
  type: 'networking',
  location: '',
  description: '',
  maxParticipants: null
})

// Données d'exemple en attendant l'intégration Baserow
const sampleEvents = [
  {
    id: 1,
    title: 'Networking Breakfast',
    date: '2025-07-25',
    time: '08:00',
    type: 'networking',
    location: 'Hotel de la Mer, Saint-Malo',
    description: 'Un petit-déjeuner networking pour développer votre réseau professionnel.',
    status: 'upcoming',
    participants: 15,
    maxParticipants: 30
  },
  {
    id: 2,
    title: 'Formation Digital Marketing',
    date: '2025-07-30',
    time: '14:00',
    type: 'formation',
    location: 'En ligne',
    description: 'Apprenez les dernières techniques de marketing digital.',
    status: 'upcoming',
    participants: 8,
    maxParticipants: 20
  }
]

const upcomingEvents = computed(() => 
  events.value.filter(e => e.status === 'upcoming')
)

const totalParticipants = computed(() => 
  events.value.reduce((sum, e) => sum + e.participants, 0)
)

const averageAttendance = computed(() => {
  if (events.value.length === 0) return 0
  const total = events.value.reduce((sum, e) => sum + (e.participants / (e.maxParticipants || e.participants)), 0)
  return Math.round((total / events.value.length) * 100)
})

const filteredEvents = computed(() => {
  let filtered = events.value
  
  if (filterType.value) {
    filtered = filtered.filter(e => e.type === filterType.value)
  }
  
  if (filterStatus.value) {
    filtered = filtered.filter(e => e.status === filterStatus.value)
  }
  
  return filtered
})

const getEventStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    upcoming: 'bg-blue-100 text-blue-800',
    ongoing: 'bg-green-100 text-green-800',
    completed: 'bg-gray-100 text-gray-800',
    cancelled: 'bg-red-100 text-red-800'
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}

const getEventStatusText = (status: string) => {
  const texts: Record<string, string> = {
    upcoming: 'À venir',
    ongoing: 'En cours',
    completed: 'Terminé',
    cancelled: 'Annulé'
  }
  return texts[status] || status
}

const formatEventDate = (date: string, time: string) => {
  const eventDate = new Date(date)
  const formattedDate = eventDate.toLocaleDateString('fr-FR', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
  return `${formattedDate} à ${time}`
}

const createEvent = () => {
  // TODO: Integrate with Baserow
  const event = {
    id: Date.now(),
    ...newEvent.value,
    status: 'upcoming',
    participants: 0
  }
  
  events.value.unshift(event)
  showCreateEventModal.value = false
  
  // Reset form
  newEvent.value = {
    title: '',
    date: '',
    time: '',
    type: 'networking',
    location: '',
    description: '',
    maxParticipants: null
  }
}

const editEvent = (event: any) => {
  console.log('Edit event:', event)
}

const viewParticipants = (event: any) => {
  console.log('View participants:', event)
}

const deleteEvent = (event: any) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
    const index = events.value.findIndex(e => e.id === event.id)
    if (index > -1) {
      events.value.splice(index, 1)
    }
  }
}

onMounted(() => {
  // Charger les données d'exemple
  events.value = [...sampleEvents]
})
</script>