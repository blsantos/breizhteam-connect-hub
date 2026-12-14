<template>
  <div class="space-y-6">
    <!-- Header avec statistiques -->
    <div class="bg-white shadow rounded-lg p-6">
      <div class="md:flex md:items-center md:justify-between">
        <div class="flex-1 min-w-0">
          <h2 class="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Gestion des Membres
          </h2>
        </div>
        <div class="mt-4 flex md:mt-0 md:ml-4">
          <button 
            @click="showAddMemberModal = true"
            class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <UserPlusIcon class="h-5 w-5 mr-2" />
            Ajouter un membre
          </button>
        </div>
      </div>
      
      <!-- Statistiques -->
      <div class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div class="bg-white overflow-hidden shadow rounded-lg border">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <UsersIcon class="h-6 w-6 text-gray-400" />
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Total Membres</dt>
                  <dd class="text-lg font-medium text-gray-900">{{ stats.total }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
        
        <div class="bg-white overflow-hidden shadow rounded-lg border">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <ShieldCheckIcon class="h-6 w-6 text-blue-400" />
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Team</dt>
                  <dd class="text-lg font-medium text-gray-900">{{ stats.team }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
        
        <div class="bg-white overflow-hidden shadow rounded-lg border">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <UserGroupIcon class="h-6 w-6 text-green-400" />
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Actifs</dt>
                  <dd class="text-lg font-medium text-gray-900">{{ stats.active }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
        
        <div class="bg-white overflow-hidden shadow rounded-lg border">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <EyeIcon class="h-6 w-6 text-yellow-400" />
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Visiteurs</dt>
                  <dd class="text-lg font-medium text-gray-900">{{ stats.visitors }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Filtres et recherche -->
    <div class="bg-white shadow rounded-lg p-6">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Rechercher</label>
          <input 
            v-model="filters.search"
            type="text"
            placeholder="Nom, email, entreprise..."
            class="input-field"
          >
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Type</label>
          <select v-model="filters.role" class="input-field">
            <option value="">Tous</option>
            <option value="Team">Team</option>
            <option value="Hôte">Hôte</option>
            <option value="Membre">Membre</option>
            <option value="Visiteur">Visiteur</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Statut</label>
          <select v-model="filters.status" class="input-field">
            <option value="">Tous</option>
            <option value="Actif">Actif</option>
            <option value="Inactif">Inactif</option>
          </select>
        </div>
        <div class="flex items-end">
          <button @click="resetFilters" class="btn btn-secondary w-full">
            Réinitialiser
          </button>
        </div>
      </div>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="bg-white shadow rounded-lg p-6">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        <p class="mt-4 text-gray-500">Chargement des membres...</p>
      </div>
    </div>

    <!-- Table des membres -->
    <div v-else class="bg-white shadow rounded-lg overflow-hidden">
      <div class="px-4 py-5 sm:p-6">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Membre
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Entreprise
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dernière activité
                </th>
                <th v-if="authStore.hasPermission('canEditMembers')" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="member in filteredMembers" :key="member.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10">
                      <img 
                        v-if="member.profilImg || member.photo || member.logo"
                        class="h-10 w-10 rounded-full object-cover" 
                        :src="member.profilImg || member.photo || member.logo" 
                        :alt="`${member.prenom} ${member.nom}`"
                        @error="$event.target.style.display='none'"
                      >
                      <div v-if="!member.profilImg && !member.photo && !member.logo" class="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                        <UserIcon class="h-6 w-6 text-gray-600" />
                      </div>
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">{{ member.prenom }} {{ member.nom }}</div>
                      <div class="text-sm text-gray-500">{{ member.email }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-900">{{ member.entreprise || '-' }}</div>
                  <div class="text-sm text-gray-500">{{ member.domaineActivite || '-' }}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full" :class="getRoleColor(member.type)">
                    {{ member.type || 'Visiteur' }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full" :class="getStatusColor(member.status)">
                    {{ member.status }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ member.dateCreation ? formatDate(member.dateCreation) : 'Non renseigné' }}
                </td>
                <td v-if="authStore.hasPermission('canEditMembers')" class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div class="flex justify-end space-x-2">
                    <button @click="editMember(member)" class="text-primary-600 hover:text-primary-900">
                      <PencilIcon class="h-4 w-4" />
                    </button>
                    <button 
                      v-if="authStore.hasPermission('canDeleteMembers')"
                      @click="deleteMember(member)" 
                      class="text-red-600 hover:text-red-900"
                    >
                      <TrashIcon class="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          
          <div v-if="filteredMembers.length === 0" class="text-center py-12">
            <UsersIcon class="h-12 w-12 mx-auto text-gray-400" />
            <p class="mt-4 text-lg text-gray-500">Aucun membre trouvé</p>
            <p class="text-gray-400">Essayez de modifier vos filtres de recherche</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Ajouter/Modifier Membre -->
    <Modal
      :open="showAddMemberModal || showEditMemberModal"
      :title="editingMember ? 'Modifier le membre' : 'Ajouter un membre'"
      :subtitle="editingMember ? `${editingMember.prenom} ${editingMember.nom}` : 'Créer un nouveau membre du réseau'"
      size="xl"
      :icon="editingMember ? PencilIcon : UserPlusIcon"
      icon-type="primary"
      :confirm-text="editingMember ? 'Modifier' : 'Créer'"
      :loading="memberFormLoading"
      @close="closeMemberModal"
      @confirm="handleModalConfirm"
    >
      <MemberForm
        ref="memberFormRef"
        :member="editingMember"
        :loading="memberFormLoading"
      />
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { breizhteamService, type Participant } from '@/services/breizhteam'
import {
  UsersIcon,
  UserPlusIcon,
  UserIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon
} from '@heroicons/vue/24/outline'
import Modal from '@/components/Modal.vue'
import MemberForm from '@/components/forms/MemberForm.vue'

const authStore = useAuthStore()

const members = ref<Participant[]>([])
const loading = ref(false)
const showAddMemberModal = ref(false)
const showEditMemberModal = ref(false)
const editingMember = ref<Participant | null>(null)
const memberFormLoading = ref(false)
const memberFormRef = ref()

const filters = ref({
  search: '',
  role: '',
  status: ''
})

const stats = computed(() => {
  const total = members.value.length
  const team = members.value.filter(m => m.type === 'Team').length
  const active = members.value.filter(m => m.status === 'Actif').length
  const visitors = members.value.filter(m => m.type === 'Visiteur' || !m.type).length
  
  return { total, team, active, visitors }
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
    console.log('Loaded members:', data) // Debug log
    members.value = data
  } catch (error) {
    console.error('Error loading members:', error)
  } finally {
    loading.value = false
  }
}

const resetFilters = () => {
  filters.value = {
    search: '',
    role: '',
    status: ''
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

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('fr-FR')
}

// Modal management
const closeMemberModal = () => {
  showAddMemberModal.value = false
  showEditMemberModal.value = false
  editingMember.value = null
}

const editMember = (member: Participant) => {
  console.log('🔧 editMember clicked with member:', member)
  console.log('🔧 Setting editingMember to copy of:', member)
  editingMember.value = { ...member }  // Create a copy to avoid mutations
  console.log('🔧 editingMember value set to:', editingMember.value)
  showEditMemberModal.value = true
  showAddMemberModal.value = false     // Ensure only edit modal is shown
  console.log('🔧 Modals state - edit:', showEditMemberModal.value, 'add:', showAddMemberModal.value)
}

// Form submission is now handled only through modal confirm button

// Handle modal confirm button click
const handleModalConfirm = async () => {
  console.log('🔧 Modal confirm clicked')
  console.log('🔧 Current loading state:', memberFormLoading.value)
  console.log('🔧 memberFormRef exists:', !!memberFormRef.value)
  
  // Prevent double submission
  if (memberFormLoading.value) {
    console.log('🔧 Already processing, skipping')
    return
  }
  
  // Validate form first
  if (!memberFormRef.value?.validateForm()) {
    console.log('🔧 Form validation failed')
    console.log('🔧 memberFormRef.value:', memberFormRef.value)
    return
  }
  
  const formData = memberFormRef.value.form
  console.log('🔧 Form data from validation:', formData)
  console.log('🔧 About to call saveMember...')
  
  try {
    await saveMember(formData)
  } catch (error) {
    console.error('🔧 Error in handleModalConfirm:', error)
  }
}

const saveMember = async (memberData: Partial<Participant>) => {
  try {
    memberFormLoading.value = true
    console.log('🔧 Saving member with data:', memberData)
    console.log('🔧 Editing member value:', editingMember.value)
    
    if (editingMember.value) {
      // Update existing member
      console.log('🔧 Updating member ID:', editingMember.value.id, 'with data:', memberData)
      const updatedMember = await breizhteamService.updateParticipant(editingMember.value.id.toString(), memberData)
      console.log('✅ Member updated successfully:', updatedMember)
    } else {
      // Create new member  
      console.log('🔧 Creating member:', memberData)
      const newMember = await breizhteamService.createParticipant(memberData)
      console.log('✅ Member created successfully:', newMember)
    }
    
    console.log('🔧 Refreshing member list...')
    await loadMembers() // Refresh list
    console.log('🔧 Closing modal...')
    closeMemberModal()
    console.log('✅ Operation completed successfully')
    
  } catch (error) {
    console.error('❌ Error saving member:', error)
    console.error('❌ Error details:', error.message, error.response)
    alert(`Erreur lors de la sauvegarde: ${error.message || 'Erreur inconnue'}`)
  } finally {
    memberFormLoading.value = false
    console.log('🔧 Loading state cleared')
  }
}

const deleteMember = async (member: Participant) => {
  console.log('🔧 Delete member clicked:', member)
  if (confirm(`Êtes-vous sûr de vouloir supprimer ${member.prenom} ${member.nom} ?`)) {
    try {
      console.log('Deleting member:', member.id)
      await breizhteamService.deleteParticipant(member.id.toString())
      console.log('Member deleted successfully')
      await loadMembers() // Refresh list
    } catch (error) {
      console.error('Error deleting member:', error)
      // TODO: Show error notification
    }
  }
}

onMounted(() => {
  console.log('🔧 Admin mounted, permissions:', authStore.permissions)
  console.log('🔧 Can view members:', authStore.hasPermission('canViewMembers'))
  console.log('🔧 User role:', authStore.userRole)
  if (authStore.hasPermission('canViewMembers')) {
    loadMembers()
  }
})
</script>