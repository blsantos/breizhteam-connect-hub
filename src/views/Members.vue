<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="md:flex md:items-center md:justify-between mb-8">
      <div class="flex-1 min-w-0">
        <h1 class="text-3xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
          Membres du réseau
        </h1>
        <p class="mt-1 text-gray-600">
          Découvrez les membres de Breizhteam Connections
        </p>
      </div>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="bg-white shadow rounded-lg p-6">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        <p class="mt-4 text-gray-500">Chargement des membres...</p>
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
            placeholder="Nom, email, entreprise..."
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          >
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Type</label>
          <select v-model="filters.role" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500">
            <option value="">Tous</option>
            <option value="Team">Team</option>
            <option value="Hôte">Hôte</option>
            <option value="Membre">Membre</option>
            <option value="Visiteur">Visiteur</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Statut</label>
          <select v-model="filters.status" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500">
            <option value="">Tous</option>
            <option value="Actif">Actif</option>
            <option value="Inactif">Inactif</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Grille des membres -->
    <div v-if="!loading" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div 
        v-for="member in filteredMembers" 
        :key="member.id"
        class="bg-white shadow rounded-lg p-6 hover:shadow-lg transition-shadow duration-200"
      >
        <div class="flex items-center space-x-4">
          <div class="flex-shrink-0">
            <img 
              v-if="member.photo || member.logo"
              class="h-12 w-12 rounded-full object-cover" 
              :src="member.photo || member.logo" 
              :alt="`${member.prenom} ${member.nom}`"
            >
            <div v-else class="h-12 w-12 rounded-full bg-gray-300 flex items-center justify-center">
              <UserIcon class="h-8 w-8 text-gray-600" />
            </div>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-lg font-medium text-gray-900 truncate">
              {{ member.prenom }} {{ member.nom }}
            </p>
            <p class="text-sm text-gray-500 truncate">{{ member.email }}</p>
          </div>
        </div>

        <div class="mt-4">
          <div class="flex items-center justify-between">
            <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full" :class="getRoleColor(member.type)">
              {{ member.type || 'Visiteur' }}
            </span>
            <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full" :class="getStatusColor(member.status)">
              {{ member.status }}
            </span>
          </div>
          
          <div v-if="member.entreprise" class="mt-2">
            <p class="text-sm font-medium text-gray-900">{{ member.entreprise }}</p>
            <p v-if="member.domaineActivite" class="text-sm text-gray-500">{{ member.domaineActivite }}</p>
          </div>

          <div v-if="member.ville || member.telephone" class="mt-2 text-sm text-gray-500">
            <p v-if="member.ville">📍 {{ member.ville }}</p>
            <p v-if="member.telephone">📞 {{ member.telephone }}</p>
          </div>

          <div v-if="member.siteWeb || member.linkedin" class="mt-4 flex space-x-2">
            <a v-if="member.siteWeb" :href="member.siteWeb" target="_blank" class="text-blue-600 hover:text-blue-800">
              🌐 Site web
            </a>
            <a v-if="member.linkedin" :href="member.linkedin" target="_blank" class="text-blue-600 hover:text-blue-800">
              💼 LinkedIn  
            </a>
          </div>

          <!-- Actions publiques -->
          <div class="mt-4 flex items-center justify-center pt-4 border-t border-gray-200">
            <button
              @click="viewMemberProfile(member)"
              class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <EyeIcon class="h-4 w-4 mr-2" />
              Voir profil
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- État vide -->
    <div v-if="!loading && filteredMembers.length === 0" class="bg-white shadow rounded-lg p-6">
      <div class="text-center py-12">
        <UsersIcon class="h-12 w-12 mx-auto text-gray-400" />
        <p class="mt-4 text-lg text-gray-500">Aucun membre trouvé</p>
        <p class="text-gray-400">Essayez de modifier vos filtres de recherche</p>
      </div>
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
import { UsersIcon, UserIcon, EyeIcon } from '@heroicons/vue/24/outline'
import MemberProfileModal from '@/components/MemberProfileModal.vue'

const members = ref<Participant[]>([])
const loading = ref(false)
const showProfileModal = ref(false)
const selectedMember = ref<Participant | null>(null)

const filters = ref({
  search: '',
  role: '',
  status: ''
})

const filteredMembers = computed(() => {
  let filtered = members.value

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    filtered = filtered.filter(m => 
      `${m.prenom} ${m.nom}`.toLowerCase().includes(search) ||
      m.email?.toLowerCase().includes(search) ||
      m.entreprise?.toLowerCase().includes(search)
    )
  }

  if (filters.value.role) {
    filtered = filtered.filter(m => m.type === filters.value.role)
  }

  if (filters.value.status) {
    filtered = filtered.filter(m => m.status === filters.value.status)
  }

  return filtered
})

const loadMembers = async () => {
  try {
    loading.value = true
    const data = await breizhteamService.getParticipants()
    console.log('Loaded members:', data)
    members.value = data
  } catch (error) {
    console.error('Error loading members:', error)
  } finally {
    loading.value = false
  }
}

const getRoleColor = (type: string) => {
  const colors: Record<string, string> = {
    'Team': 'bg-blue-100 text-blue-800',
    'Hôte': 'bg-purple-100 text-purple-800', 
    'Membre': 'bg-green-100 text-green-800',
    'Visiteur': 'bg-yellow-100 text-yellow-800'
  }
  return colors[type] || 'bg-gray-100 text-gray-800'
}

const getStatusColor = (status: string) => {
  return status === 'Actif' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
}

// Actions publiques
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