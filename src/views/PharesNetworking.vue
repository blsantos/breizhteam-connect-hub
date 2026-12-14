<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Hero Section -->
    <div class="text-center mb-12">
      <div class="flex justify-center mb-6">
        <div class="text-8xl text-primary-600">♖</div>
      </div>
      <h1 class="text-4xl font-bold text-gray-900 sm:text-5xl">
        Les Phares du Networking
      </h1>
      <p class="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
        Qui sont les Phares du Networking ?
      </p>
      <p class="mt-6 text-lg text-gray-500 max-w-4xl mx-auto">
        Nos Phares sont des lieux d'accueil soigneusement sélectionnés et des individus inspirants qui partagent notre vision 
        d'un réseautage professionnel dynamique et ouvert.
      </p>
    </div>

    <!-- Les trois rôles des Phares -->
    <section class="mb-16">
      <div class="bg-white shadow-lg rounded-lg p-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-8 text-center">Les Trois Rôles Clés de nos Phares</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="flex justify-center mb-4">
              <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                <span class="text-2xl">🤝</span>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Facilitateurs de Rencontres</h3>
            <p class="text-gray-600">
              Fournir un environnement propice aux discussions et encourager l'échange libre d'idées 
              dans une atmosphère conviviale et respectueuse.
            </p>
          </div>

          <div class="text-center">
            <div class="flex justify-center mb-4">
              <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                <span class="text-2xl">⚡</span>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Catalyseurs d'Opportunités</h3>
            <p class="text-gray-600">
              Emplacements stratégiques qui amplifient les chances de rencontres significatives 
              et facilitent les partenariats durables potentiels.
            </p>
          </div>

          <div class="text-center">
            <div class="flex justify-center mb-4">
              <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                <span class="text-2xl">🏛️</span>
              </div>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Gardiens de l'Esprit Breton</h3>
            <p class="text-gray-600">
              Refléter la richesse culturelle de la Bretagne en mélangeant tradition et modernité 
              pour inspirer nos membres navigateurs.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Carte des hôtes - Full Width après Hero -->
    <div v-if="!loading && hasGPSHotes" class="w-full bg-white shadow-lg mb-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="text-2xl font-bold text-gray-900">Localisation des Phares du Networking</h2>
            <p class="text-gray-600 mt-1">{{ hotesWithGPS.length }} phares géolocalisés - Vos havres de connexions en Bretagne</p>
          </div>
          <div class="flex items-center space-x-4 text-sm">
            <div class="flex items-center">
              <div class="w-3 h-3 bg-green-600 rounded-full mr-2"></div>
              <span class="text-gray-600">🟢 Phares actifs</span>
            </div>
            <div class="flex items-center">
              <div class="w-3 h-3 bg-amber-600 rounded-full mr-2"></div>
              <span class="text-gray-600">🟡 En attente</span>
            </div>
            <div class="flex items-center">
              <div class="w-3 h-3 bg-gray-500 rounded-full mr-2"></div>
              <span class="text-gray-600">🔴 Inactifs</span>
            </div>
          </div>
        </div>
        <div class="h-96 rounded-xl overflow-hidden shadow-lg">
          <HotesMap :hotes="filteredHotes" :selected-hote="selectedMapHote" />
        </div>
      </div>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white shadow rounded-lg p-6 mb-8">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p class="mt-4 text-gray-500">Chargement des phares...</p>
        </div>
      </div>
    </div>

    <!-- Filtres -->
    <div v-else class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white shadow rounded-lg p-6 mb-8">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Rechercher un phare</label>
            <input 
              v-model="filters.search"
              type="text"
              placeholder="Nom, adresse, description..."
              class="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            >
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Type d'établissement</label>
            <select v-model="filters.type" class="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500">
              <option value="">Tous les types</option>
              <option value="Restaurant">Restaurant</option>
              <option value="Bar">Bar</option>
              <option value="Café">Café</option>
              <option value="Hôtel">Hôtel</option>
              <option value="Espace événementiel">Espace événementiel</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Statut</label>
            <select v-model="filters.status" class="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500">
              <option value="">Tous</option>
              <option value="Actif">Phares actifs</option>
              <option value="En Attente">En attente</option>
              <option value="Inactif">Inactifs</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Nos Phares du Networking -->
      <section class="mb-16">
      <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">
        Nos Havres de Connexions
      </h2>
      
      <!-- Grille des hôtes -->
      <div v-if="!loading" class="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div 
          v-for="hote in filteredHotes" 
          :key="hote.id"
          class="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
        >
          <!-- Image du lieu -->
          <div class="h-48 bg-gradient-to-br from-primary-400 to-primary-600 relative">
            <img 
              v-if="hote.photos && hote.photos.length > 0"
              class="w-full h-full object-cover" 
              :src="hote.photos[0]" 
              :alt="hote.nom"
            >
            <div v-else class="flex items-center justify-center h-full">
              <div class="text-6xl text-white">♖</div>
            </div>
            <!-- Badge du statut -->
            <div class="absolute top-4 right-4">
              <span class="inline-flex px-3 py-1 text-xs font-semibold rounded-full text-white bg-black bg-opacity-50">
                {{ hote.status }}
              </span>
            </div>
            <!-- Logo si disponible -->
            <div v-if="hote.logo" class="absolute bottom-4 left-4">
              <img class="w-12 h-12 rounded-full bg-white p-1" :src="hote.logo" :alt="`Logo ${hote.nom}`">
            </div>
          </div>

          <!-- Contenu de la carte -->
          <div class="p-6">
            <div class="flex items-start justify-between mb-4">
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-900 mb-2">{{ hote.nom }}</h3>
                <p v-if="hote.type" class="text-primary-600 font-medium">{{ hote.type }}</p>
              </div>
              <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full" :class="getStatusColor(hote.status)">
                {{ getStatusIcon(hote.status) }} {{ hote.status }}
              </span>
            </div>

            <div v-if="hote.description" class="mb-4">
              <p class="text-gray-600">{{ hote.description }}</p>
            </div>

            <!-- Informations pratiques -->
            <div class="space-y-3 mb-4">
              <div v-if="hote.adresse" class="flex items-start text-sm text-gray-600">
                <span class="mr-2 mt-0.5">📍</span>
                <div>
                  <p>{{ hote.adresse }}</p>
                  <p v-if="hote.ville" class="font-medium">{{ hote.ville }}</p>
                </div>
              </div>
              
              <div v-if="hote.telephone" class="flex items-center text-sm text-gray-600">
                <span class="mr-2">📞</span>
                <a :href="`tel:${hote.telephone}`" class="hover:text-primary-600">
                  {{ hote.telephone }}
                </a>
              </div>
              
              <div v-if="hote.siteWeb" class="flex items-center text-sm text-gray-600">
                <span class="mr-2">🌐</span>
                <a :href="hote.siteWeb" target="_blank" class="hover:text-primary-600 underline">
                  Visiter le site web
                </a>
              </div>
            </div>

            <!-- Actions -->
            <div class="pt-4 border-t border-gray-200 space-y-2">
              <button
                v-if="hote.adresse"
                @click="openMap(hote)"
                class="w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                <span class="mr-2">🗺️</span>
                Localiser sur la carte
              </button>
              
              <button
                @click="contactHote(hote)"
                class="w-full inline-flex items-center justify-center px-4 py-2 border border-primary-300 shadow-sm text-sm font-medium rounded-md text-primary-700 bg-primary-50 hover:bg-primary-100 transition-colors"
              >
                <span class="mr-2">♖</span>
                Contacter ce phare
              </button>
            </div>
          </div>
        </div>
        </div>
      </section>
    </div>

    <!-- État vide -->
    <div v-if="!loading && filteredHotes.length === 0" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white shadow rounded-lg p-12">
        <div class="text-center">
          <div class="text-6xl text-gray-400 mb-4">♖</div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">Aucun phare trouvé</h3>
          <p class="text-gray-500">Modifiez vos critères de recherche pour explorer d'autres lieux</p>
        </div>
      </div>
    </div>

    <!-- CTA pour devenir Phare -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
      <section class="bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-lg p-8 text-center">
      <h2 class="text-2xl font-bold mb-4">Devenez un Phare du Networking</h2>
      <p class="text-lg text-primary-100 mb-6">
        Votre établissement peut devenir un havres de connexions pour notre communauté bretonne
      </p>
      <div class="space-y-3 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
        <router-link
          to="/register"
          class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 transition-colors duration-200"
        >
          ♖ Proposer mon établissement
        </router-link>
        <a
          href="mailto:contact@breizhteam.com"
          class="inline-flex items-center px-6 py-3 border-2 border-white text-base font-medium rounded-md text-white hover:bg-white hover:text-primary-600 transition-colors duration-200"
        >
          📧 Nous contacter
        </a>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { breizhteamService, type Hote } from '@/services/breizhteam'
import HotesMap from '@/components/HotesMap.vue'

const hotes = ref<Hote[]>([])
const loading = ref(false)
const selectedMapHote = ref<Hote | null>(null)

const filters = ref({
  search: '',
  type: '',
  status: ''
})

const filteredHotes = computed(() => {
  let filtered = hotes.value

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    filtered = filtered.filter(h => 
      h.nom.toLowerCase().includes(search) ||
      h.description?.toLowerCase().includes(search) ||
      h.adresse?.toLowerCase().includes(search) ||
      h.ville?.toLowerCase().includes(search)
    )
  }

  if (filters.value.type) {
    filtered = filtered.filter(h => h.type === filters.value.type)
  }

  if (filters.value.status) {
    filtered = filtered.filter(h => h.status === filters.value.status)
  }

  return filtered
})

const hotesWithGPS = computed(() => {
  return hotes.value.filter(h => 
    h.latitude && h.longitude && 
    !isNaN(parseFloat(h.latitude)) && !isNaN(parseFloat(h.longitude))
  )
})

const hasGPSHotes = computed(() => hotesWithGPS.value.length > 0)

const loadHotes = async () => {
  try {
    loading.value = true
    const data = await breizhteamService.getHotes()
    hotes.value = data
  } catch (error) {
    console.error('Error loading hôtes:', error)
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

const getStatusIcon = (status: string) => {
  const icons: Record<string, string> = {
    'Actif': '🟢',
    'En Attente': '🟡',
    'Inactif': '🔴'
  }
  return icons[status] || '⚪'
}

const openMap = (hote: Hote) => {
  const query = encodeURIComponent(`${hote.nom}, ${hote.adresse}, ${hote.ville}`)
  window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank')
}

const contactHote = (hote: Hote) => {
  if (hote.telephone) {
    window.open(`tel:${hote.telephone}`)
  } else if (hote.siteWeb) {
    window.open(hote.siteWeb, '_blank')
  } else {
    alert(`Pour contacter ${hote.nom}, veuillez consulter leurs informations ci-dessus.`)
  }
}

onMounted(() => {
  loadHotes()
})
</script>