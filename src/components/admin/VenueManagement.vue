<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="bg-white shadow rounded-lg p-6">
      <div class="md:flex md:items-center md:justify-between">
        <div class="flex-1 min-w-0">
          <h2 class="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Gestion des Lieux Partenaires
          </h2>
          <p class="mt-1 text-sm text-gray-500">
            Gérez les lieux de rencontres mensuelles et les partenariats
          </p>
        </div>
        <div class="mt-4 flex md:mt-0 md:ml-4">
          <button 
            v-if="authStore.hasPermission('canManageVenues')"
            @click="showAddVenueModal = true"
            class="btn btn-primary"
          >
            <PlusIcon class="h-5 w-5 mr-2" />
            Ajouter un lieu
          </button>
        </div>
      </div>
    </div>

    <!-- Statistiques des lieux -->
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <MapPinIcon class="h-6 w-6 text-blue-400" />
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Total Lieux</dt>
                <dd class="text-lg font-medium text-gray-900">{{ venues.length }}</dd>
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
                <dt class="text-sm font-medium text-gray-500 truncate">Actifs</dt>
                <dd class="text-lg font-medium text-gray-900">{{ activeVenues.length }}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
      
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <CalendarIcon class="h-6 w-6 text-purple-400" />
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Événements ce mois</dt>
                <dd class="text-lg font-medium text-gray-900">{{ monthlyEvents }}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
      
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <StarIcon class="h-6 w-6 text-yellow-400" />
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Note moyenne</dt>
                <dd class="text-lg font-medium text-gray-900">{{ averageRating }}/5</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Liste des lieux -->
    <div class="bg-white shadow rounded-lg overflow-hidden">
      <div class="px-4 py-5 border-b border-gray-200 sm:px-6">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-medium text-gray-900">Lieux partenaires</h3>
          <div class="flex space-x-3">
            <input 
              v-model="searchTerm" 
              type="text" 
              placeholder="Rechercher un lieu..."
              class="input-field text-sm w-64"
            />
            <select v-model="filterStatus" class="input-field text-sm">
              <option value="">Tous les statuts</option>
              <option value="active">Actif</option>
              <option value="inactive">Inactif</option>
              <option value="pending">En attente</option>
            </select>
          </div>
        </div>
      </div>
      
      <div class="divide-y divide-gray-200">
        <div v-for="venue in filteredVenues" :key="venue.id" class="p-6 hover:bg-gray-50">
          <div class="flex items-start justify-between">
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <img 
                  v-if="venue.image"
                  class="h-20 w-20 rounded-lg object-cover" 
                  :src="venue.image" 
                  :alt="venue.name"
                />
                <div v-else class="h-20 w-20 rounded-lg bg-gray-200 flex items-center justify-center">
                  <MapPinIcon class="h-8 w-8 text-gray-400" />
                </div>
              </div>
              
              <div class="flex-1 min-w-0">
                <div class="flex items-center space-x-2">
                  <h4 class="text-lg font-medium text-gray-900">{{ venue.name }}</h4>
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full" :class="getVenueStatusColor(venue.status)">
                    {{ getVenueStatusText(venue.status) }}
                  </span>
                  <div v-if="venue.featured" class="flex items-center text-yellow-500">
                    <StarIcon class="h-4 w-4" />
                    <span class="text-xs ml-1">Mis en avant</span>
                  </div>
                </div>
                
                <div class="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  <div class="flex items-center text-sm text-gray-500">
                    <MapPinIcon class="h-4 w-4 mr-1" />
                    {{ venue.address }}
                  </div>
                  <div class="flex items-center text-sm text-gray-500">
                    <PhoneIcon class="h-4 w-4 mr-1" />
                    {{ venue.phone }}
                  </div>
                  <div class="flex items-center text-sm text-gray-500">
                    <UsersIcon class="h-4 w-4 mr-1" />
                    Capacité: {{ venue.capacity }} personnes
                  </div>
                  <div class="flex items-center text-sm text-gray-500">
                    <CurrencyEuroIcon class="h-4 w-4 mr-1" />
                    {{ venue.priceRange || 'Gratuit' }}
                  </div>
                  <div class="flex items-center text-sm text-gray-500">
                    <CalendarIcon class="h-4 w-4 mr-1" />
                    {{ venue.eventsCount }} événements
                  </div>
                  <div class="flex items-center text-sm text-gray-500">
                    <StarIcon class="h-4 w-4 mr-1" />
                    {{ venue.rating || 'Non noté' }}/5
                  </div>
                </div>
                
                <p class="mt-3 text-sm text-gray-600 line-clamp-2">{{ venue.description }}</p>
                
                <!-- Services disponibles -->
                <div class="mt-3 flex flex-wrap gap-2">
                  <span 
                    v-for="service in venue.services" 
                    :key="service"
                    class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {{ service }}
                  </span>
                </div>
              </div>
            </div>
            
            <div v-if="authStore.hasPermission('canManageVenues')" class="flex items-center space-x-2">
              <button 
                @click="toggleFeatured(venue)" 
                :class="venue.featured ? 'text-yellow-600' : 'text-gray-400 hover:text-yellow-500'"
                :title="venue.featured ? 'Retirer de la mise en avant' : 'Mettre en avant'"
              >
                <StarIcon class="h-5 w-5" />
              </button>
              <button @click="editVenue(venue)" class="btn btn-secondary btn-sm">
                <PencilIcon class="h-4 w-4 mr-1" />
                Modifier
              </button>
              <button @click="viewVenueDetails(venue)" class="btn btn-secondary btn-sm">
                <EyeIcon class="h-4 w-4 mr-1" />
                Détails
              </button>
              <button @click="deleteVenue(venue)" class="btn btn-danger btn-sm">
                <TrashIcon class="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
        
        <div v-if="filteredVenues.length === 0" class="p-12 text-center">
          <MapPinIcon class="h-12 w-12 mx-auto text-gray-400" />
          <h3 class="mt-4 text-lg font-medium text-gray-900">Aucun lieu trouvé</h3>
          <p class="mt-2 text-gray-500">
            {{ searchTerm || filterStatus ? 'Aucun lieu ne correspond à vos critères de recherche.' : 'Commencez par ajouter votre premier lieu partenaire.' }}
          </p>
          <button 
            v-if="authStore.hasPermission('canManageVenues') && !searchTerm && !filterStatus"
            @click="showAddVenueModal = true" 
            class="mt-4 btn btn-primary"
          >
            Ajouter un lieu
          </button>
        </div>
      </div>
    </div>

    <!-- Modal d'ajout de lieu -->
    <div v-if="showAddVenueModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
        <div class="mt-3">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-medium text-gray-900">Ajouter un nouveau lieu partenaire</h3>
            <button @click="showAddVenueModal = false" class="text-gray-400 hover:text-gray-600">
              <XMarkIcon class="h-6 w-6" />
            </button>
          </div>
          
          <form @submit.prevent="addVenue" class="space-y-4">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="sm:col-span-2">
                <label class="block text-sm font-medium text-gray-700">Nom du lieu</label>
                <input v-model="newVenue.name" type="text" required class="input-field" />
              </div>
              
              <div class="sm:col-span-2">
                <label class="block text-sm font-medium text-gray-700">Adresse complète</label>
                <textarea v-model="newVenue.address" rows="2" required class="input-field"></textarea>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700">Téléphone</label>
                <input v-model="newVenue.phone" type="tel" class="input-field" />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700">Email</label>
                <input v-model="newVenue.email" type="email" class="input-field" />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700">Capacité (personnes)</label>
                <input v-model="newVenue.capacity" type="number" class="input-field" />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700">Gamme de prix</label>
                <input v-model="newVenue.priceRange" type="text" placeholder="Ex: 50-100€" class="input-field" />
              </div>
              
              <div class="sm:col-span-2">
                <label class="block text-sm font-medium text-gray-700">Site web</label>
                <input v-model="newVenue.website" type="url" class="input-field" />
              </div>
              
              <div class="sm:col-span-2">
                <label class="block text-sm font-medium text-gray-700">Description</label>
                <textarea v-model="newVenue.description" rows="3" class="input-field"></textarea>
              </div>
              
              <div class="sm:col-span-2">
                <label class="block text-sm font-medium text-gray-700">Services disponibles</label>
                <div class="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  <label v-for="service in availableServices" :key="service" class="flex items-center">
                    <input 
                      v-model="newVenue.services" 
                      :value="service" 
                      type="checkbox" 
                      class="mr-2 rounded border-gray-300"
                    />
                    <span class="text-sm">{{ service }}</span>
                  </label>
                </div>
              </div>
            </div>
            
            <div class="flex justify-end space-x-3 pt-4">
              <button type="button" @click="showAddVenueModal = false" class="btn btn-secondary">
                Annuler
              </button>
              <button type="submit" class="btn btn-primary">
                Ajouter le lieu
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
  MapPinIcon,
  PlusIcon,
  CheckCircleIcon,
  CalendarIcon,
  StarIcon,
  PhoneIcon,
  UsersIcon,
  CurrencyEuroIcon,
  PencilIcon,
  EyeIcon,
  TrashIcon,
  XMarkIcon
} from '@heroicons/vue/24/outline'

const authStore = useAuthStore()

const venues = ref<any[]>([])
const showAddVenueModal = ref(false)
const searchTerm = ref('')
const filterStatus = ref('')

const newVenue = ref({
  name: '',
  address: '',
  phone: '',
  email: '',
  website: '',
  description: '',
  capacity: null,
  priceRange: '',
  services: []
})

const availableServices = [
  'WiFi gratuit',
  'Parking',
  'Climatisation',
  'Projecteur',
  'Système audio',
  'Restauration',
  'Bar',
  'Terrasse',
  'Accessibilité PMR',
  'Matériel événementiel'
]

// Données d'exemple
const sampleVenues = [
  {
    id: 1,
    name: 'Hotel de la Mer',
    address: '12 Chaussée du Sillon, 35400 Saint-Malo',
    phone: '02 99 40 87 70',
    email: 'contact@hoteldelamer.fr',
    website: 'https://hoteldelamer.fr',
    description: 'Hôtel 4 étoiles face à la mer avec salles de réunion modernes et vue panoramique sur la baie de Saint-Malo.',
    capacity: 80,
    priceRange: '100-200€',
    status: 'active',
    featured: true,
    rating: 4.5,
    eventsCount: 12,
    services: ['WiFi gratuit', 'Parking', 'Climatisation', 'Projecteur', 'Restauration', 'Bar'],
    image: null
  },
  {
    id: 2,
    name: 'Le Grand Café',
    address: '8 Rue de Toulouse, 35400 Saint-Malo',
    phone: '02 99 40 82 95',
    email: 'reservation@legrandcafe.fr',
    website: 'https://legrandcafe-saintmalo.fr',
    description: 'Brasserie traditionnelle au cœur de Saint-Malo, idéale pour les petits-déjeuners networking.',
    capacity: 40,
    priceRange: '30-60€',
    status: 'active',
    featured: false,
    rating: 4.2,
    eventsCount: 8,
    services: ['WiFi gratuit', 'Restauration', 'Bar', 'Terrasse'],
    image: null
  },
  {
    id: 3,
    name: 'Centre de Congrès Palais du Grand Large',
    address: 'Esplanade Saint-Vincent, 35400 Saint-Malo',
    phone: '02 99 40 78 90',
    email: 'info@palaisdugrandlarge.com',
    website: 'https://palaisdugrandlarge.com',
    description: 'Centre de congrès moderne avec équipements techniques de pointe pour vos grands événements.',
    capacity: 300,
    priceRange: '500-1500€',
    status: 'pending',
    featured: false,
    rating: null,
    eventsCount: 0,
    services: ['WiFi gratuit', 'Parking', 'Climatisation', 'Projecteur', 'Système audio', 'Matériel événementiel', 'Accessibilité PMR'],
    image: null
  }
]

const activeVenues = computed(() => venues.value.filter(v => v.status === 'active'))
const monthlyEvents = computed(() => venues.value.reduce((sum, v) => sum + v.eventsCount, 0))
const averageRating = computed(() => {
  const ratedVenues = venues.value.filter(v => v.rating)
  if (ratedVenues.length === 0) return 0
  const sum = ratedVenues.reduce((sum, v) => sum + v.rating, 0)
  return (sum / ratedVenues.length).toFixed(1)
})

const filteredVenues = computed(() => {
  let filtered = venues.value

  if (searchTerm.value) {
    const search = searchTerm.value.toLowerCase()
    filtered = filtered.filter(v => 
      v.name.toLowerCase().includes(search) ||
      v.address.toLowerCase().includes(search) ||
      v.description.toLowerCase().includes(search)
    )
  }

  if (filterStatus.value) {
    filtered = filtered.filter(v => v.status === filterStatus.value)
  }

  return filtered.sort((a, b) => {
    // Les lieux mis en avant d'abord
    if (a.featured && !b.featured) return -1
    if (!a.featured && b.featured) return 1
    // Puis les actifs
    if (a.status === 'active' && b.status !== 'active') return -1
    if (a.status !== 'active' && b.status === 'active') return 1
    return a.name.localeCompare(b.name)
  })
})

const getVenueStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-red-100 text-red-800',
    pending: 'bg-yellow-100 text-yellow-800'
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}

const getVenueStatusText = (status: string) => {
  const texts: Record<string, string> = {
    active: 'Actif',
    inactive: 'Inactif',
    pending: 'En attente'
  }
  return texts[status] || status
}

const addVenue = () => {
  const venue = {
    id: Date.now(),
    ...newVenue.value,
    status: 'pending',
    featured: false,
    rating: null,
    eventsCount: 0
  }
  
  venues.value.push(venue)
  showAddVenueModal.value = false
  
  // Reset form
  newVenue.value = {
    name: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    description: '',
    capacity: null,
    priceRange: '',
    services: []
  }
}

const toggleFeatured = (venue: any) => {
  venue.featured = !venue.featured
}

const editVenue = (venue: any) => {
  console.log('Edit venue:', venue)
}

const viewVenueDetails = (venue: any) => {
  console.log('View venue details:', venue)
}

const deleteVenue = (venue: any) => {
  if (confirm(`Êtes-vous sûr de vouloir supprimer le lieu "${venue.name}" ?`)) {
    const index = venues.value.findIndex(v => v.id === venue.id)
    if (index > -1) {
      venues.value.splice(index, 1)
    }
  }
}

onMounted(() => {
  venues.value = [...sampleVenues]
})
</script>