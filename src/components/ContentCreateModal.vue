<template>
  <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
    <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
      <div class="mt-3">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-lg font-medium text-gray-900">
            Créer un nouveau contenu
          </h3>
          <button
            @click="$emit('cancel')"
            class="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <XMarkIcon class="h-6 w-6" />
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSave" class="space-y-6">
          <!-- Key -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Identifiant unique *
            </label>
            <input
              type="text"
              v-model="newContent.key"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
              placeholder="ex: hero_title, stats_members"
              pattern="[a-z0-9_]+"
              title="Utilisez uniquement des lettres minuscules, chiffres et underscores"
            />
            <p class="mt-1 text-xs text-gray-500">
              Utilisez uniquement des lettres minuscules, chiffres et underscores (_)
            </p>
          </div>

          <!-- Description -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <input
              type="text"
              v-model="newContent.description"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
              placeholder="Description claire du contenu"
            />
          </div>

          <!-- Type -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Type de contenu *
            </label>
            <select
              v-model="newContent.type"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">Choisissez un type</option>
              <option value="text">Texte simple</option>
              <option value="rich_text">Texte riche (HTML)</option>
              <option value="number">Nombre</option>
              <option value="url">URL/Lien</option>
              <option value="image">Image</option>
              <option value="color">Couleur</option>
            </select>
          </div>

          <!-- Value (dynamic based on type) -->
          <div v-if="newContent.type">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Valeur initiale
            </label>
            
            <!-- Text -->
            <template v-if="newContent.type === 'text'">
              <input
                type="text"
                v-model="newContent.value"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                placeholder="Votre texte"
              />
            </template>

            <!-- Rich Text -->
            <template v-else-if="newContent.type === 'rich_text'">
              <textarea
                v-model="newContent.value"
                rows="4"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                placeholder="Votre texte (HTML autorisé)"
              ></textarea>
              <p class="mt-1 text-xs text-gray-500">
                Vous pouvez utiliser du HTML basique (&lt;strong&gt;, &lt;em&gt;, &lt;br&gt;, etc.)
              </p>
            </template>

            <!-- Number -->
            <template v-else-if="newContent.type === 'number'">
              <input
                type="number"
                v-model="newContent.value"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                placeholder="0"
              />
            </template>

            <!-- URL -->
            <template v-else-if="newContent.type === 'url'">
              <input
                type="url"
                v-model="newContent.value"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                placeholder="https://exemple.com"
              />
            </template>

            <!-- Image -->
            <template v-else-if="newContent.type === 'image'">
              <input
                type="url"
                v-model="newContent.value"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                placeholder="https://exemple.com/image.jpg"
              />
            </template>

            <!-- Color -->
            <template v-else-if="newContent.type === 'color'">
              <div class="flex items-center space-x-3">
                <input
                  type="color"
                  v-model="newContent.value"
                  class="h-10 w-20 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  v-model="newContent.value"
                  class="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                  placeholder="#ffffff"
                />
              </div>
            </template>
          </div>

          <!-- Default Value -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Valeur par défaut
            </label>
            <template v-if="newContent.type === 'rich_text'">
              <textarea
                v-model="newContent.defaultValue"
                rows="3"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                placeholder="Valeur de sauvegarde si le contenu est réinitialisé"
              ></textarea>
            </template>
            <template v-else>
              <input
                :type="getInputType(newContent.type)"
                v-model="newContent.defaultValue"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                placeholder="Valeur de sauvegarde si le contenu est réinitialisé"
              />
            </template>
            <p class="mt-1 text-xs text-gray-500">
              Cette valeur sera utilisée lors des réinitialisations
            </p>
          </div>

          <!-- Category and Page -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Catégorie *
              </label>
              <select
                v-model="newContent.category"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">Choisissez une catégorie</option>
                <option value="hero">Hero</option>
                <option value="features">Fonctionnalités</option>
                <option value="stats">Statistiques</option>
                <option value="cta">Call-to-Action</option>
                <option value="navigation">Navigation</option>
                <option value="footer">Pied de page</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Page *
              </label>
              <select
                v-model="newContent.page"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">Choisissez une page</option>
                <option value="home">Accueil</option>
                <option value="members">Membres</option>
                <option value="venues">Lieux</option>
                <option value="events">Événements</option>
                <option value="about">À propos</option>
                <option value="contact">Contact</option>
              </select>
            </div>
          </div>

          <!-- Order -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Ordre d'affichage
            </label>
            <input
              type="number"
              v-model.number="newContent.order"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
              min="0"
              placeholder="0"
            />
            <p class="mt-1 text-xs text-gray-500">
              Les éléments avec un ordre plus petit apparaissent en premier
            </p>
          </div>

          <!-- Actions -->
          <div class="flex justify-end space-x-3 pt-6 border-t">
            <button
              type="button"
              @click="$emit('cancel')"
              class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="!isValid"
              class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Créer
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { XMarkIcon } from '@heroicons/vue/24/outline'
import type { ContentBlock } from '@/services/content'

// Emits
const emit = defineEmits<{
  save: [content: Omit<ContentBlock, 'id' | 'lastUpdated' | 'updatedBy'>]
  cancel: []
}>()

// State
const newContent = ref({
  key: '',
  type: 'text' as ContentBlock['type'],
  value: '',
  defaultValue: '',
  description: '',
  category: '',
  page: '',
  order: 0
})

// Computed
const isValid = computed(() => {
  const required = ['key', 'type', 'description', 'category', 'page']
  return required.every(field => newContent.value[field as keyof typeof newContent.value])
})

// Methods
const handleSave = () => {
  if (isValid.value) {
    // Utiliser la valeur comme valeur par défaut si elle n'est pas définie
    if (!newContent.value.defaultValue && newContent.value.value) {
      newContent.value.defaultValue = newContent.value.value
    }
    
    emit('save', { ...newContent.value })
  }
}

const getInputType = (type: string) => {
  const typeMap = {
    text: 'text',
    number: 'number',
    url: 'url',
    image: 'url',
    color: 'text'
  }
  return typeMap[type as keyof typeof typeMap] || 'text'
}
</script>