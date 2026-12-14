<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <h1 class="text-3xl font-bold text-gray-900 mb-8">Mon Profil</h1>
    
    <div class="bg-white shadow rounded-lg p-6">
      <div class="flex items-center space-x-6 mb-6">
        <div class="h-24 w-24 rounded-full bg-primary-600 flex items-center justify-center">
          <span class="text-2xl font-bold text-white">
            {{ user?.name?.charAt(0).toUpperCase() || 'U' }}
          </span>
        </div>
        <div>
          <h2 class="text-2xl font-bold text-gray-900">{{ user?.name || 'Utilisateur' }}</h2>
          <p class="text-gray-600">{{ user?.email }}</p>
          <p class="text-sm text-gray-500">{{ user?.role || 'Membre' }}</p>
        </div>
      </div>
      
      <div class="border-t pt-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Informations du profil</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-700">Nom</label>
            <p class="mt-1 text-sm text-gray-900">{{ user?.name || 'Non renseigné' }}</p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700">Email</label>
            <p class="mt-1 text-sm text-gray-900">{{ user?.email || 'Non renseigné' }}</p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700">Rôle</label>
            <p class="mt-1 text-sm text-gray-900">{{ user?.role || 'Membre' }}</p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700">Statut</label>
            <span :class="user?.active ? 'text-green-600' : 'text-red-600'" class="mt-1 text-sm font-medium">
              {{ user?.active ? 'Actif' : 'Inactif' }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const user = computed(() => authStore.user)
</script>