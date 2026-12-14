<template>
  <Modal
    :open="open"
    :title="`${member?.prenom} ${member?.nom}`"
    :subtitle="member?.entreprise || 'Profil membre'"
    size="lg"
    :icon="UserIcon"
    icon-type="primary"
    :show-footer="false"
    @close="$emit('close')"
  >
    <div v-if="member" class="space-y-6">
      <!-- Photo et infos principales -->
      <div class="flex items-start space-x-4">
        <div class="flex-shrink-0">
          <img 
            v-if="member.photo || member.logo"
            class="h-20 w-20 rounded-full object-cover" 
            :src="member.photo || member.logo" 
            :alt="`${member.prenom} ${member.nom}`"
          >
          <div v-else class="h-20 w-20 rounded-full bg-gray-300 flex items-center justify-center">
            <UserIcon class="h-12 w-12 text-gray-600" />
          </div>
        </div>
        <div class="flex-1">
          <h3 class="text-xl font-semibold text-gray-900">{{ member.prenom }} {{ member.nom }}</h3>
          <p class="text-gray-500">{{ member.email }}</p>
          <div class="mt-2 flex items-center space-x-2">
            <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full" :class="getRoleColor(member.type)">
              {{ member.type || 'Visiteur' }}
            </span>
            <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full" :class="getStatusColor(member.status)">
              {{ member.status }}
            </span>
          </div>
        </div>
      </div>

      <!-- Informations de contact -->
      <div class="border-t border-gray-200 pt-4">
        <h4 class="text-lg font-medium text-gray-900 mb-3">Informations de contact</h4>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div v-if="member.telephone">
            <dt class="text-sm font-medium text-gray-500">Téléphone</dt>
            <dd class="mt-1 text-sm text-gray-900">
              <a :href="`tel:${member.telephone}`" class="hover:text-primary-600">
                {{ member.telephone }}
              </a>
            </dd>
          </div>
          <div v-if="member.ville">
            <dt class="text-sm font-medium text-gray-500">Ville</dt>
            <dd class="mt-1 text-sm text-gray-900">{{ member.ville }}</dd>
          </div>
          <div v-if="member.adresse">
            <dt class="text-sm font-medium text-gray-500">Adresse</dt>
            <dd class="mt-1 text-sm text-gray-900">{{ member.adresse }}</dd>
          </div>
        </div>
      </div>

      <!-- Informations professionnelles -->
      <div v-if="member.entreprise || member.domaineActivite" class="border-t border-gray-200 pt-4">
        <h4 class="text-lg font-medium text-gray-900 mb-3">Informations professionnelles</h4>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div v-if="member.entreprise">
            <dt class="text-sm font-medium text-gray-500">Entreprise</dt>
            <dd class="mt-1 text-sm text-gray-900">{{ member.entreprise }}</dd>
          </div>
          <div v-if="member.domaineActivite">
            <dt class="text-sm font-medium text-gray-500">Domaine d'activité</dt>
            <dd class="mt-1 text-sm text-gray-900">{{ member.domaineActivite }}</dd>
          </div>
        </div>
      </div>

      <!-- Liens externes -->
      <div v-if="member.siteWeb || member.linkedin || member.facebook || member.instagram" class="border-t border-gray-200 pt-4">
        <h4 class="text-lg font-medium text-gray-900 mb-3">Liens</h4>
        <div class="flex flex-wrap gap-3">
          <a v-if="member.siteWeb" :href="member.siteWeb" target="_blank" class="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded text-gray-700 bg-white hover:bg-gray-50">
            <GlobeAltIcon class="h-4 w-4 mr-2" />
            Site web
          </a>
          <a v-if="member.linkedin" :href="member.linkedin" target="_blank" class="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded text-gray-700 bg-white hover:bg-gray-50">
            💼 LinkedIn
          </a>
          <a v-if="member.facebook" :href="member.facebook" target="_blank" class="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded text-gray-700 bg-white hover:bg-gray-50">
            📘 Facebook
          </a>
          <a v-if="member.instagram" :href="member.instagram" target="_blank" class="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded text-gray-700 bg-white hover:bg-gray-50">
            📷 Instagram
          </a>
        </div>
      </div>

      <!-- Description -->
      <div v-if="member.description" class="border-t border-gray-200 pt-4">
        <h4 class="text-lg font-medium text-gray-900 mb-3">Description</h4>
        <p class="text-gray-600">{{ member.description }}</p>
      </div>

      <!-- Membre depuis -->
      <div v-if="member.dateCreation" class="border-t border-gray-200 pt-4">
        <div class="text-sm text-gray-500">
          Membre depuis {{ formatDate(member.dateCreation) }}
        </div>
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { UserIcon, GlobeAltIcon } from '@heroicons/vue/24/outline'
import Modal from '@/components/Modal.vue'
import type { Participant } from '@/services/breizhteam'

interface Props {
  open: boolean
  member: Participant | null
}

defineProps<Props>()

defineEmits<{
  close: []
}>()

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
</script>