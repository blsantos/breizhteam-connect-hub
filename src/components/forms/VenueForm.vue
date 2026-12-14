<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <!-- Informations de base -->
    <div>
      <label for="nom" class="block text-sm font-medium text-gray-700">Nom du lieu *</label>
      <input
        id="nom"
        v-model="form.nom"
        type="text"
        required
        class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
      />
      <p v-if="errors.nom" class="mt-1 text-sm text-red-600">{{ errors.nom }}</p>
    </div>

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
          <option value="restaurant">Restaurant</option>
          <option value="hotel">Hôtel</option>
          <option value="salle">Salle de réception</option>
          <option value="entreprise">Entreprise</option>
          <option value="coworking">Espace de coworking</option>
          <option value="autre">Autre</option>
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
          <option value="En Attente">En Attente</option>
          <option value="Inactif">Inactif</option>
        </select>
        <p v-if="errors.status" class="mt-1 text-sm text-red-600">{{ errors.status }}</p>
      </div>
    </div>

    <!-- Description -->
    <div>
      <label for="description" class="block text-sm font-medium text-gray-700">Description</label>
      <textarea
        id="description"
        v-model="form.description"
        rows="3"
        class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
        placeholder="Description du lieu, services offerts, spécialités..."
      />
    </div>

    <!-- Adresse -->
    <div class="border-t border-gray-200 pt-6">
      <h3 class="text-lg font-medium text-gray-900 mb-4">Adresse & Contact</h3>
      
      <div>
        <label for="adresse" class="block text-sm font-medium text-gray-700">Adresse</label>
        <input
          id="adresse"
          v-model="form.adresse"
          type="text"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
        />
      </div>

      <div class="grid grid-cols-1 gap-6 sm:grid-cols-3 mt-4">
        <div>
          <label for="ville" class="block text-sm font-medium text-gray-700">Ville *</label>
          <input
            id="ville"
            v-model="form.ville"
            type="text"
            required
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
          <p v-if="errors.ville" class="mt-1 text-sm text-red-600">{{ errors.ville }}</p>
        </div>
        <div>
          <label for="codePostal" class="block text-sm font-medium text-gray-700">Code postal</label>
          <input
            id="codePostal"
            v-model="form.codePostal"
            type="text"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
        </div>
        <div>
          <label for="pays" class="block text-sm font-medium text-gray-700">Pays</label>
          <select
            id="pays"
            v-model="form.pays"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          >
            <option value="">Sélectionner un pays</option>
            <option value="France">France</option>
            <option value="Brésil">Brésil</option>
            <option value="Autre">Autre</option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 mt-4">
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
          <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
        </div>
      </div>
    </div>

    <!-- Informations complémentaires -->
    <div class="border-t border-gray-200 pt-6">
      <h3 class="text-lg font-medium text-gray-900 mb-4">Informations complémentaires</h3>
      
      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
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
          <label for="reseauxSociaux" class="block text-sm font-medium text-gray-700">Réseaux sociaux</label>
          <input
            id="reseauxSociaux"
            v-model="form.reseauxSociaux"
            type="url"
            placeholder="Instagram, Facebook, etc."
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 sm:grid-cols-3 mt-4">
        <div>
          <label for="capacite" class="block text-sm font-medium text-gray-700">Capacité</label>
          <input
            id="capacite"
            v-model.number="form.capacite"
            type="number"
            min="1"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
        </div>
        <div>
          <label for="prixMoyen" class="block text-sm font-medium text-gray-700">Prix moyen (€)</label>
          <input
            id="prixMoyen"
            v-model.number="form.prixMoyen"
            type="number"
            min="0"
            step="0.01"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          />
        </div>
        <div>
          <label for="note" class="block text-sm font-medium text-gray-700">Note (/5)</label>
          <select
            id="note"
            v-model.number="form.note"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
          >
            <option :value="null">Non noté</option>
            <option :value="1">1 ⭐</option>
            <option :value="2">2 ⭐⭐</option>
            <option :value="3">3 ⭐⭐⭐</option>
            <option :value="4">4 ⭐⭐⭐⭐</option>
            <option :value="5">5 ⭐⭐⭐⭐⭐</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Services et équipements -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-3">Services et équipements</label>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <label v-for="service in availableServices" :key="service.key" class="flex items-center">
          <input
            :value="service.key"
            type="checkbox"
            :checked="form.services.includes(service.key)"
            @change="toggleService(service.key)"
            class="rounded border-gray-300 text-primary-600 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          />
          <span class="ml-2 text-sm text-gray-700">{{ service.label }}</span>
        </label>
      </div>
    </div>

    <!-- Notes internes -->
    <div>
      <label for="notes" class="block text-sm font-medium text-gray-700">Notes internes</label>
      <textarea
        id="notes"
        v-model="form.notes"
        rows="3"
        class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
        placeholder="Notes internes sur ce lieu..."
      />
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Hote } from '@/services/breizhteam'

interface Props {
  venue?: Hote | null
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  venue: null,
  loading: false
})

const emit = defineEmits<{
  submit: [data: Partial<Hote>]
}>()

const availableServices = [
  { key: 'wifi', label: 'Wi-Fi' },
  { key: 'parking', label: 'Parking' },
  { key: 'climatisation', label: 'Climatisation' },
  { key: 'terrasse', label: 'Terrasse' },
  { key: 'accessible', label: 'Accessible PMR' },
  { key: 'projection', label: 'Équipement projection' },
  { key: 'son', label: 'Système audio' },
  { key: 'cuisine', label: 'Cuisine équipée' },
  { key: 'hebergement', label: 'Hébergement' }
]

// Form data
const form = ref({
  nom: '',
  type: '',
  status: '',
  description: '',
  adresse: '',
  ville: '',
  codePostal: '',
  pays: 'France',
  telephone: '',
  email: '',
  siteWeb: '',
  reseauxSociaux: '',
  capacite: null as number | null,
  prixMoyen: null as number | null,
  note: null as number | null,
  services: [] as string[],
  notes: ''
})

// Errors
const errors = ref<Record<string, string>>({})

// Watch for venue prop changes (edit mode)
watch(() => props.venue, (venue) => {
  if (venue) {
    form.value = {
      nom: venue.nom || '',
      type: venue.type || '',
      status: venue.status || '',
      description: venue.description || '',
      adresse: venue.adresse || '',
      ville: venue.ville || '',
      codePostal: venue.codePostal || '',
      pays: venue.pays || 'France',
      telephone: venue.telephone || '',
      email: venue.email || '',
      siteWeb: venue.siteWeb || '',
      reseauxSociaux: venue.reseauxSociaux || '',
      capacite: venue.capacite || null,
      prixMoyen: venue.prixMoyen || null,
      note: venue.note || null,
      services: venue.services || [],
      notes: venue.notes || ''
    }
  }
}, { immediate: true })

const toggleService = (serviceKey: string) => {
  const index = form.value.services.indexOf(serviceKey)
  if (index > -1) {
    form.value.services.splice(index, 1)
  } else {
    form.value.services.push(serviceKey)
  }
}

const validateForm = (): boolean => {
  errors.value = {}
  
  if (!form.value.nom.trim()) {
    errors.value.nom = 'Le nom du lieu est requis'
  }
  
  if (!form.value.type) {
    errors.value.type = 'Le type est requis'
  }
  
  if (!form.value.status) {
    errors.value.status = 'Le statut est requis'
  }
  
  if (!form.value.ville.trim()) {
    errors.value.ville = 'La ville est requise'
  }
  
  if (form.value.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'L\'email n\'est pas valide'
  }
  
  return Object.keys(errors.value).length === 0
}

const handleSubmit = () => {
  if (validateForm() && !props.loading) {
    emit('submit', { ...form.value })
  }
}

// Expose validation function for external use
defineExpose({
  validateForm,
  form
})
</script>