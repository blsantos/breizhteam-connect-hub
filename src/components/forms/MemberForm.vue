<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <!-- Informations personnelles -->
    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <div>
        <label for="prenom" class="block text-sm font-medium text-gray-700">Prénom *</label>
        <input
          id="prenom"
          v-model="form.prenom"
          type="text"
          required
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
        />
        <p v-if="errors.prenom" class="mt-1 text-sm text-red-600">{{ errors.prenom }}</p>
      </div>
      <div>
        <label for="nom" class="block text-sm font-medium text-gray-700">Nom *</label>
        <input
          id="nom"
          v-model="form.nom"
          type="text"
          required
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
        />
        <p v-if="errors.nom" class="mt-1 text-sm text-red-600">{{ errors.nom }}</p>
      </div>
    </div>

    <div>
      <label for="email" class="block text-sm font-medium text-gray-700">Email *</label>
      <input
        id="email"
        v-model="form.email"
        type="email"
        required
        class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
      />
      <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ errors.email }}</p>
    </div>

    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <div>
        <label for="telephone" class="block text-sm font-medium text-gray-700">Téléphone</label>
        <input
          id="telephone"
          v-model="form.telephone"
          type="tel"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
        />
      </div>
      <div>
        <label for="ville" class="block text-sm font-medium text-gray-700">Ville</label>
        <input
          id="ville"
          v-model="form.ville"
          type="text"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
        />
      </div>
    </div>

    <!-- Informations professionnelles -->
    <div class="border-t border-gray-200 pt-6">
      <h3 class="text-lg font-medium text-gray-900 mb-4">Informations professionnelles</h3>
      
      <div>
        <label for="entreprise" class="block text-sm font-medium text-gray-700">Entreprise</label>
        <input
          id="entreprise"
          v-model="form.entreprise"
          type="text"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
        />
      </div>

      <div class="mt-4">
        <label for="domaineActivite" class="block text-sm font-medium text-gray-700">Domaine d'activité</label>
        <select
          id="domaineActivite"
          v-model="form.domaineActivite"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
        >
          <option value="">Sélectionner un domaine</option>
          <option value="Technology">Technologie</option>
          <option value="Finance">Finance</option>
          <option value="Healthcare">Santé</option>
          <option value="Education">Éducation</option>
          <option value="Consulting">Conseil</option>
          <option value="Manufacturing">Industrie</option>
          <option value="Services">Services</option>
          <option value="Other">Autre</option>
        </select>
      </div>

      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 mt-4">
        <div>
          <label for="siteWeb" class="block text-sm font-medium text-gray-700">Site web</label>
          <input
            id="siteWeb"
            v-model="form.siteWeb"
            type="url"
            placeholder="https://"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
        </div>
        <div>
          <label for="linkedin" class="block text-sm font-medium text-gray-700">LinkedIn</label>
          <input
            id="linkedin"
            v-model="form.linkedin"
            type="url"
            placeholder="https://linkedin.com/in/"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
        </div>
      </div>
    </div>

    <!-- Type et statut -->
    <div class="border-t border-gray-200 pt-6">
      <h3 class="text-lg font-medium text-gray-900 mb-4">Statut dans le réseau</h3>
      
      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label for="type" class="block text-sm font-medium text-gray-700">Type *</label>
          <select
            id="type"
            v-model="form.type"
            required
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          >
            <option value="">Sélectionner un type</option>
            <option v-if="canAssignTeam" value="Team">Team</option>
            <option value="Hôte">Hôte</option>
            <option value="Membre">Membre</option>
            <option value="Visiteur">Visiteur</option>
          </select>
          <p v-if="errors.type" class="mt-1 text-sm text-red-600">{{ errors.type }}</p>
        </div>
        <div>
          <label for="status" class="block text-sm font-medium text-gray-700">Statut *</label>
          <select
            id="status"
            v-model="form.status"
            required
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          >
            <option value="">Sélectionner un statut</option>
            <option value="Actif">Actif</option>
            <option value="Inactif">Inactif</option>
          </select>
          <p v-if="errors.status" class="mt-1 text-sm text-red-600">{{ errors.status }}</p>
        </div>
      </div>
    </div>

    <!-- Notes -->
    <div>
      <label for="notes" class="block text-sm font-medium text-gray-700">Notes internes</label>
      <textarea
        id="notes"
        v-model="form.notes"
        rows="3"
        class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
        placeholder="Notes internes sur ce membre..."
      />
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { hasPermission } from '@/utils/permissions'
import type { Participant } from '@/services/breizhteam'

interface Props {
  member?: Participant | null
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  member: null,
  loading: false
})

const emit = defineEmits<{
  submit: [data: Partial<Participant>]
}>()

const authStore = useAuthStore()
const canAssignTeam = computed(() => hasPermission(authStore.userRole, 'canManageRoles'))

// Form data
const form = ref({
  prenom: '',
  nom: '',
  email: '',
  telephone: '',
  ville: '',
  entreprise: '',
  domaineActivite: '',
  siteWeb: '',
  linkedin: '',
  type: '',
  status: '',
  notes: ''
})

// Errors
const errors = ref<Record<string, string>>({})

// Watch for member prop changes (edit mode)
watch(() => props.member, (member) => {
  if (member) {
    form.value = {
      prenom: member.prenom || '',
      nom: member.nom || '',
      email: member.email || '',
      telephone: member.telephone || '',
      ville: member.ville || '',
      entreprise: member.entreprise || '',
      domaineActivite: member.domaineActivite || '',
      siteWeb: member.siteWeb || '',
      linkedin: member.linkedin || '',
      type: member.type || '',
      status: member.status || '',
      notes: member.notes || ''
    }
  }
}, { immediate: true })

const validateForm = (): boolean => {
  console.log('🔧 validateForm called with form:', form.value)
  errors.value = {}
  
  if (!form.value.prenom.trim()) {
    errors.value.prenom = 'Le prénom est requis'
    console.log('🔧 Validation error: prenom required')
  }
  
  if (!form.value.nom.trim()) {
    errors.value.nom = 'Le nom est requis'
    console.log('🔧 Validation error: nom required')
  }
  
  if (!form.value.email.trim()) {
    errors.value.email = 'L\'email est requis'
    console.log('🔧 Validation error: email required')
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'L\'email n\'est pas valide'
    console.log('🔧 Validation error: email invalid')
  }
  
  if (!form.value.type) {
    errors.value.type = 'Le type est requis'
    console.log('🔧 Validation error: type required')
  }
  
  if (!form.value.status) {
    errors.value.status = 'Le statut est requis'
    console.log('🔧 Validation error: status required')
  }
  
  const isValid = Object.keys(errors.value).length === 0
  console.log('🔧 Form validation result:', isValid, 'errors:', errors.value)
  return isValid
}

const handleSubmit = (event?: Event) => {
  if (event) {
    event.preventDefault() // Prevent default form submission
  }
  console.log('🔧 MemberForm handleSubmit called, loading:', props.loading)
  if (validateForm() && !props.loading) {
    console.log('🔧 Emitting form data:', form.value)
    emit('submit', { ...form.value })
  }
}

// Expose validation function for external use
defineExpose({
  validateForm,
  form
})
</script>