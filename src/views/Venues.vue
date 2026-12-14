<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="md:flex md:items-center md:justify-between mb-8">
      <div class="flex-1 min-w-0">
        <h1 class="text-3xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
          Lieux & Venues
        </h1>
        <p class="mt-1 text-gray-600">
          Découvrez les lieux partenaires qui accueillent nos événements Breizhteam
        </p>
      </div>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="bg-white shadow rounded-lg p-6">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        <p class="mt-4 text-gray-500">Chargement des lieux...</p>
      </div>
    </div>

    <!-- Filtres et recherche -->
    <div v-else class="bg-white shadow rounded-lg p-6 mb-6">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label class="block text-sm font-medium text-gray-700">Rechercher</label>
          <input 
            v-model="filters.search"
            type="text"
            placeholder="Nom, ville, type..."
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          >
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Type</label>
          <select v-model="filters.type" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500">
            <option value="">Tous</option>
            <option value="restaurant">Restaurant</option>
            <option value="hotel">Hôtel</option>
            <option value="salle">Salle</option>
            <option value="entreprise">Entreprise</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Statut</label>
          <select v-model="filters.status" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500">
            <option value="">Tous</option>
            <option value="Actif">Actif</option>
            <option value="En Attente">En Attente</option>
            <option value="Inactif">Inactif</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Grille des lieux -->
    <div v-if="!loading" class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div 
        v-for="venue in filteredVenues" 
        :key="venue.id"
        class="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200"
      >
        <!-- Image principale -->
        <div class="relative h-48">
          <img 
            v-if="venue.photos && venue.photos.length > 0"
            class="w-full h-full object-cover" 
            :src="venue.photos[0]" 
            :alt="venue.nom"
          >
          <div v-else class="w-full h-full bg-gray-300 flex items-center justify-center">
            <BuildingStorefrontIcon class="h-12 w-12 text-gray-600" />
          </div>
          
          <!-- Badge de statut -->
          <div class="absolute top-4 right-4">
            <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full" :class="getStatusColor(venue.status)">
              {{ venue.status }}
            </span>
          </div>
        </div>

        <div class="p-6">
          <!-- Header avec nom et type -->
          <div class="flex items-start justify-between mb-4">
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-900 mb-1">{{ venue.nom }}</h3>
              <div class="flex items-center space-x-2">
                <span v-if="venue.type" class="inline-flex px-2 py-1 text-xs font-medium rounded-full" :class="getTypeColor(venue.type)">
                  {{ venue.type }}
                </span>
              </div>
            </div>
            <div v-if="venue.logo" class="flex-shrink-0 ml-4">
              <img 
                class="h-12 w-12 object-contain" 
                :src="venue.logo" 
                :alt="`Logo ${venue.nom}`"
              >
            </div>
          </div>

          <!-- Description -->
          <div v-if="venue.description" class="mb-4">
            <p class="text-sm text-gray-600 line-clamp-3">{{ venue.description }}</p>
          </div>

          <!-- Informations de contact -->
          <div class="space-y-2 mb-4">
            <div v-if="venue.adresse || venue.ville" class="flex items-center text-sm text-gray-500">
              <MapPinIcon class="h-4 w-4 mr-2 flex-shrink-0" />
              <span>{{ venue.adresse }}{{ venue.adresse && venue.ville ? ', ' : '' }}{{ venue.ville }}</span>
            </div>
            <div v-if="venue.telephone" class="flex items-center text-sm text-gray-500">
              <PhoneIcon class="h-4 w-4 mr-2 flex-shrink-0" />
              <a :href="`tel:${venue.telephone}`" class="hover:text-primary-600">{{ venue.telephone }}</a>
            </div>
            <div v-if="venue.siteWeb" class="flex items-center text-sm text-gray-500">
              <GlobeAltIcon class="h-4 w-4 mr-2 flex-shrink-0" />
              <a :href="venue.siteWeb" target="_blank" class="hover:text-primary-600">Visiter le site</a>
            </div>
          </div>

          <!-- Galerie photos -->
          <div v-if="venue.photos && venue.photos.length > 1" class="mt-4">
            <div class="grid grid-cols-4 gap-2">
              <img 
                v-for="(photo, index) in venue.photos.slice(1, 5)" 
                :key="index"
                class="w-full h-16 object-cover rounded cursor-pointer hover:opacity-75"
                :src="photo" 
                :alt="`Photo ${index + 2} de ${venue.nom}`"
                @click="openPhotoModal(photo)"
              >
            </div>
            <p v-if="venue.photos.length > 5" class="text-xs text-gray-500 mt-2">
              +{{ venue.photos.length - 4 }} photos
            </p>
          </div>

          <!-- Actions publiques -->
          <div class="mt-4 flex items-center justify-center pt-4 border-t border-gray-200">
            <button
              @click="viewVenueDetails(venue)"
              class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <EyeIcon class="h-4 w-4 mr-2" />
              Voir détails
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- État vide -->
    <div v-if="!loading && filteredVenues.length === 0" class="bg-white shadow rounded-lg p-6">
      <div class="text-center py-12">
        <BuildingStorefrontIcon class="h-12 w-12 mx-auto text-gray-400" />
        <p class="mt-4 text-lg text-gray-500">Aucun lieu trouvé</p>
        <p class="text-gray-400">Essayez de modifier vos filtres de recherche</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { breizhteamService, type Hote } from '@/services/breizhteam'
import { 
  BuildingStorefrontIcon, 
  MapPinIcon, 
  PhoneIcon, 
  GlobeAltIcon,
  EyeIcon
} from '@heroicons/vue/24/outline'

const venues = ref<Hote[]>([])
const loading = ref(false)

const filters = ref({
  search: '',
  type: '',
  status: ''
})

const filteredVenues = computed(() => {
  let filtered = venues.value

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    filtered = filtered.filter(v => 
      v.nom?.toLowerCase().includes(search) ||
      v.ville?.toLowerCase().includes(search) ||
      v.type?.toLowerCase().includes(search) ||
      v.description?.toLowerCase().includes(search)
    )
  }

  if (filters.value.type) {
    filtered = filtered.filter(v => v.type?.toLowerCase().includes(filters.value.type.toLowerCase()))
  }

  if (filters.value.status) {
    filtered = filtered.filter(v => v.status === filters.value.status)
  }

  return filtered
})

const loadVenues = async () => {
  try {
    loading.value = true
    const data = await breizhteamService.getHotes()
    console.log('Loaded venues:', data)
    venues.value = data
  } catch (error) {
    console.error('Error loading venues:', error)
  } finally {
    loading.value = false
  }
}

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    'Actif': 'bg-green-100 text-green-800',
    'En Attente': 'bg-yellow-100 text-yellow-800',
    'Inactif': 'bg-red-100 text-red-800'
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}

const getTypeColor = (type: string) => {
  const colors: Record<string, string> = {
    'restaurant': 'bg-orange-100 text-orange-800',
    'hotel': 'bg-blue-100 text-blue-800',
    'salle': 'bg-purple-100 text-purple-800',
    'entreprise': 'bg-green-100 text-green-800'
  }
  return colors[type.toLowerCase()] || 'bg-gray-100 text-gray-800'
}

const openPhotoModal = (photoUrl: string) => {
  window.open(photoUrl, '_blank')
}

// Actions publiques
const viewVenueDetails = (venue: Hote) => {
  console.log('Voir détails venue:', venue)
  // TODO: Naviguer vers page détail venue ou modal
}

onMounted(() => {
  loadVenues()
})
</script>