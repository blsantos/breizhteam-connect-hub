<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Hero Section -->
    <div class="text-center mb-12">
      <div class="flex justify-center mb-6">
        <div class="text-8xl text-primary-600">⎈</div>
      </div>
      <h1 class="text-4xl font-bold text-gray-900 sm:text-5xl">
        Les Navigateurs d'Affaires
      </h1>
      <p class="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
        Là où les idées rencontrent l'opportunité
      </p>
      <p class="mt-6 text-lg text-gray-500 max-w-4xl mx-auto">
        Rejoignez une communauté d'esprits avant-gardistes : entrepreneurs, créateurs d'innovation, artisans du changement. 
        Ensemble, nous façonnons le futur des affaires en Bretagne et au-delà, unis par la passion pour l'innovation 
        et l'engagement à la collaboration.
      </p>
    </div>

    <!-- Carte des navigateurs - Full Width après Hero -->
    <div v-if="!loading && hasGPSMembers" class="w-full bg-white shadow-lg mb-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="text-2xl font-bold text-gray-900">Localisation des Navigateurs d'Affaires</h2>
            <p class="text-gray-600 mt-1">{{ membersWithGPS.length }} navigateurs géolocalisés sur la carte interactive</p>
          </div>
          <div class="flex items-center space-x-4 text-sm">
            <div class="flex items-center">
              <div class="w-3 h-3 bg-blue-800 rounded-full mr-2"></div>
              <span class="text-gray-600">⭐ Équipe</span>
            </div>
            <div class="flex items-center">
              <div class="w-3 h-3 bg-green-600 rounded-full mr-2"></div>
              <span class="text-gray-600">👤 Membres</span>
            </div>
            <div class="flex items-center">
              <div class="w-3 h-3 bg-purple-600 rounded-full mr-2"></div>
              <span class="text-gray-600">🏠 Hôtes</span>
            </div>
            <div class="flex items-center">
              <div class="w-3 h-3 bg-gray-500 rounded-full mr-2"></div>
              <span class="text-gray-600">👁️ Visiteurs</span>
            </div>
          </div>
        </div>
        <div class="h-96 rounded-xl overflow-hidden shadow-lg">
          <MembersMap :members="filteredMembers" :selected-member="selectedMapMember" />
        </div>
      </div>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white shadow rounded-lg p-6">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p class="mt-4 text-gray-500">Chargement des navigateurs...</p>
        </div>
      </div>
    </div>

    <!-- Filtres et recherche -->
    <div v-else class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white shadow rounded-lg p-6 mb-8">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Rechercher un navigateur</label>
          <input 
            v-model="filters.search"
            type="text"
            placeholder="Nom, entreprise, domaine..."
            class="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          >
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Type de navigateur</label>
          <select v-model="filters.role" class="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500">
            <option value="">Tous les navigateurs</option>
            <option value="Team">Équipe BreizhTeam</option>
            <option value="Hôte">Hôte partenaire</option>
            <option value="Membre">Membre actif</option>
            <option value="Visiteur">Visiteur</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Étiquettes</label>
          <select v-model="filters.selectedTag" class="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500">
            <option value="">Toutes les étiquettes</option>
            <option v-for="tag in availableTags" :key="tag" :value="tag">
              🏷️ {{ tag }}
            </option>
          </select>
        </div>
      </div>
      
    </div>

        <!-- Grille des navigateurs -->
        <div v-if="!loading" class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <div 
        v-for="(member, index) in filteredMembers" 
        :key="member.id"
        class="bg-white shadow-lg rounded-lg overflow-hidden hover-lift animate-fade-in-up opacity-0"
        :class="`animate-delay-${Math.min((index % 5) * 100 + 100, 500)}`"
      >
        <!-- Photo de profil -->
        <div class="h-48 bg-gradient-to-br from-primary-400 to-primary-600 relative">
          <img 
            v-if="member.profilImg || member.photo || member.logo"
            class="w-full h-full object-cover" 
            :src="member.profilImg || member.photo || member.logo" 
            :alt="`${member.prenom} ${member.nom}`"
          >
          <div v-else class="flex items-center justify-center h-full">
            <div class="text-6xl text-white">⎈</div>
          </div>
          <!-- Badge du type -->
          <div class="absolute top-4 right-4">
            <span class="inline-flex px-3 py-1 text-xs font-semibold rounded-full text-white bg-black bg-opacity-50">
              {{ member.type || 'Visiteur' }}
            </span>
          </div>
        </div>

        <!-- Contenu de la carte -->
        <div class="p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-xl font-bold text-gray-900">
              {{ member.prenom }} {{ member.nom }}
            </h3>
            <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full" :class="getStatusColor(member.status)">
              {{ member.status === 'Actif' ? '🟢 Actif' : '🔴 En pause' }}
            </span>
          </div>

          <div v-if="member.entreprise" class="mb-3">
            <p class="text-lg font-semibold text-primary-600">{{ member.entreprise }}</p>
            <p v-if="member.domaineActivite" class="text-sm text-gray-500">{{ member.domaineActivite }}</p>
          </div>

          <div v-if="member.email" class="mb-3">
            <p class="text-sm text-gray-600 flex items-center">
              <span class="mr-2">✉️</span>
              {{ member.email }}
            </p>
          </div>

          <div class="space-y-2 mb-4">
            <div v-if="member.ville" class="flex items-center text-sm text-gray-600">
              <span class="mr-2">📍</span>
              <span>{{ member.ville }}</span>
            </div>
            <div v-if="member.telephone" class="flex items-center text-sm text-gray-600">
              <span class="mr-2">📞</span>
              <a :href="`tel:${member.telephone}`" class="hover:text-primary-600">
                {{ member.telephone }}
              </a>
            </div>
          </div>

          <!-- Tags/Étiquettes -->
          <div v-if="member.etiquettes && member.etiquettes.length > 0" class="mb-4">
            <TagsList 
              :tags="member.etiquettes"
              display-mode="card"
            />
          </div>

          <!-- Liens sociaux -->
          <div v-if="member.siteWeb || member.linkedin || member.facebook || member.instagram" class="flex flex-wrap gap-2 mb-4">
            <a v-if="member.siteWeb" :href="member.siteWeb" target="_blank" 
               class="inline-flex items-center px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors">
              🌐 Site web
            </a>
            <a v-if="member.linkedin" :href="member.linkedin" target="_blank" 
               class="inline-flex items-center px-2 py-1 text-xs bg-blue-100 hover:bg-blue-200 text-blue-800 rounded transition-colors">
              💼 LinkedIn
            </a>
            <a v-if="member.facebook" :href="member.facebook" target="_blank" 
               class="inline-flex items-center px-2 py-1 text-xs bg-blue-100 hover:bg-blue-200 text-blue-800 rounded transition-colors">
              📘 Facebook
            </a>
            <a v-if="member.instagram" :href="member.instagram" target="_blank" 
               class="inline-flex items-center px-2 py-1 text-xs bg-pink-100 hover:bg-pink-200 text-pink-800 rounded transition-colors">
              📷 Instagram
            </a>
          </div>

          <!-- Action -->
          <div class="pt-4 border-t border-gray-200">
            <button
              @click="viewMemberProfile(member)"
              class="w-full inline-flex items-center justify-center px-4 py-2 border border-primary-300 shadow-sm text-sm font-medium rounded-md text-primary-700 bg-primary-50 hover:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
            >
              <span class="mr-2">⎈</span>
              Voir le profil du navigateur
            </button>
          </div>
        </div>
        </div>
      </div>
    </div>

    <!-- État vide -->
    <div v-if="!loading && filteredMembers.length === 0" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white shadow rounded-lg p-12">
        <div class="text-center">
          <div class="text-6xl text-gray-400 mb-4">⎈</div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">Aucun navigateur trouvé</h3>
          <p class="text-gray-500">Modifiez vos critères de recherche pour explorer d'autres profils</p>
        </div>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
      <section class="bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-lg p-8 text-center">
      <h2 class="text-2xl font-bold mb-4">Rejoignez les Navigateurs d'Affaires</h2>
      <p class="text-lg text-primary-100 mb-6">
        Devenez membre de notre communauté d'entrepreneurs innovants et développez votre réseau professionnel
      </p>
      <router-link
        to="/register"
        class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 transition-colors duration-200"
      >
        🎯 Devenir Navigateur
      </router-link>
      </section>
    </div>

    <!-- Modal Profil Membre -->
    <MemberProfileModal
      :open="showProfileModal"
      :member="selectedMember"
      @close="closeProfileModal"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { breizhteamService, type Participant } from '@/services/breizhteam'
import MemberProfileModal from '@/components/MemberProfileModal.vue'
import MembersMap from '@/components/MembersMap.vue'
import TagsList from '@/components/ui/TagsList.vue'

const members = ref<Participant[]>([])
const loading = ref(false)
const showProfileModal = ref(false)
const selectedMember = ref<Participant | null>(null)
const selectedMapMember = ref<Participant | null>(null)

const filters = ref({
  search: '',
  role: '',
  selectedTag: ''
})

const filteredMembers = computed(() => {
  let filtered = members.value

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    filtered = filtered.filter(m => 
      `${m.prenom} ${m.nom}`.toLowerCase().includes(search) ||
      m.email?.toLowerCase().includes(search) ||
      m.entreprise?.toLowerCase().includes(search) ||
      m.domaineActivite?.toLowerCase().includes(search)
    )
  }

  if (filters.value.role) {
    filtered = filtered.filter(m => m.type === filters.value.role)
  }

  if (filters.value.selectedTag) {
    filtered = filtered.filter(m => 
      m.etiquettes && m.etiquettes.includes(filters.value.selectedTag)
    )
  }

  return filtered
})

const availableTags = computed(() => {
  const allTags = members.value
    .flatMap(m => m.etiquettes || [])
    .filter((tag, index, arr) => arr.indexOf(tag) === index)
    .sort()
  return allTags
})

const membersWithGPS = computed(() => {
  return members.value.filter(m => 
    m.latitude && m.longitude && 
    !isNaN(parseFloat(m.latitude)) && !isNaN(parseFloat(m.longitude))
  )
})

const hasGPSMembers = computed(() => membersWithGPS.value.length > 0)

const loadMembers = async () => {
  try {
    loading.value = true
    const data = await breizhteamService.getParticipants()
    members.value = data
  } catch (error) {
    console.error('Error loading members:', error)
  } finally {
    loading.value = false
  }
}

const getStatusColor = (status: string) => {
  return status === 'Actif' 
    ? 'bg-green-100 text-green-800' 
    : 'bg-red-100 text-red-800'
}

const viewMemberProfile = (member: Participant) => {
  selectedMember.value = member
  showProfileModal.value = true
}

const closeProfileModal = () => {
  showProfileModal.value = false
  selectedMember.value = null
}


onMounted(() => {
  loadMembers()
})
</script>