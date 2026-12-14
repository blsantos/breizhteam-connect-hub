<template>
  <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
    <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
      <div class="mt-3">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-lg font-medium text-gray-900">
            Modifier le contenu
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
          <!-- Key (read-only) -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Identifiant
            </label>
            <input
              type="text"
              :value="localContent.key"
              readonly
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 text-gray-500 cursor-not-allowed"
            />
          </div>

          <!-- Description -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <input
              type="text"
              v-model="localContent.description"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
              placeholder="Description du contenu"
            />
          </div>

          <!-- Type (read-only) -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Type
            </label>
            <div class="flex items-center">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    :class="getTypeColor(localContent.type)">
                {{ getTypeLabel(localContent.type) }}
              </span>
            </div>
          </div>

          <!-- Value (dynamic based on type) -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Valeur
            </label>
            
            <!-- Text -->
            <template v-if="localContent.type === 'text'">
              <input
                type="text"
                v-model="localContent.value"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                placeholder="Votre texte"
              />
            </template>

            <!-- Rich Text -->
            <template v-else-if="localContent.type === 'rich_text'">
              <textarea
                v-model="localContent.value"
                rows="6"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                placeholder="Votre texte (HTML autorisé)"
              ></textarea>
              <p class="mt-1 text-xs text-gray-500">
                Vous pouvez utiliser du HTML basique (&lt;strong&gt;, &lt;em&gt;, &lt;br&gt;, etc.)
              </p>
            </template>

            <!-- Number -->
            <template v-else-if="localContent.type === 'number'">
              <input
                type="number"
                v-model="localContent.value"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                placeholder="0"
              />
            </template>

            <!-- URL -->
            <template v-else-if="localContent.type === 'url'">
              <input
                type="url"
                v-model="localContent.value"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                placeholder="https://exemple.com"
              />
            </template>

            <!-- Image -->
            <template v-else-if="localContent.type === 'image'">
              <div class="space-y-3">
                <input
                  type="url"
                  v-model="localContent.value"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                  placeholder="https://exemple.com/image.jpg"
                />
                <div v-if="localContent.value" class="mt-2">
                  <p class="text-sm text-gray-500 mb-2">Aperçu :</p>
                  <img
                    :src="localContent.value"
                    alt="Aperçu"
                    class="h-32 w-auto object-cover rounded border"
                    @error="imageError = true"
                  />
                  <p v-if="imageError" class="text-sm text-red-500 mt-1">
                    Impossible de charger l'image
                  </p>
                </div>
              </div>
            </template>

            <!-- Color -->
            <template v-else-if="localContent.type === 'color'">
              <div class="flex items-center space-x-3">
                <input
                  type="color"
                  v-model="localContent.value"
                  class="h-10 w-20 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  v-model="localContent.value"
                  class="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                  placeholder="#ffffff"
                />
              </div>
            </template>
          </div>

          <!-- Default Value Preview -->
          <div class="bg-gray-50 p-3 rounded-md">
            <p class="text-sm font-medium text-gray-700 mb-1">Valeur par défaut :</p>
            <p class="text-sm text-gray-600">{{ localContent.defaultValue || 'Aucune' }}</p>
          </div>

          <!-- Category and Page -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Catégorie
              </label>
              <select
                v-model="localContent.category"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
              >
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
                Page
              </label>
              <select
                v-model="localContent.page"
                class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
              >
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
              v-model.number="localContent.order"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
              min="0"
            />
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
              type="button"
              @click="resetToDefault"
              class="px-4 py-2 border border-yellow-300 rounded-md shadow-sm text-sm font-medium text-yellow-700 bg-yellow-50 hover:bg-yellow-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
            >
              Valeur par défaut
            </button>
            <button
              type="submit"
              :disabled="!isValid"
              class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { XMarkIcon } from '@heroicons/vue/24/outline'
import type { ContentBlock } from '@/services/content'

// Props
interface Props {
  content: ContentBlock
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits<{
  save: [content: ContentBlock]
  cancel: []
}>()

// State
const localContent = ref<ContentBlock>({ ...props.content })
const imageError = ref(false)

// Computed
const isValid = computed(() => {
  if (!localContent.value.key || !localContent.value.description) {
    return false
  }
  
  if (localContent.value.type === 'url' && localContent.value.value) {
    try {
      new URL(localContent.value.value)
    } catch {
      return false
    }
  }
  
  return true
})

// Methods
const handleSave = () => {
  if (isValid.value) {
    emit('save', localContent.value)
  }
}

const resetToDefault = () => {
  if (confirm('Êtes-vous sûr de vouloir restaurer la valeur par défaut ?')) {
    localContent.value.value = localContent.value.defaultValue
  }
}

const getTypeColor = (type: string) => {
  const colors = {
    text: 'bg-blue-100 text-blue-800',
    rich_text: 'bg-purple-100 text-purple-800',
    image: 'bg-green-100 text-green-800',
    number: 'bg-yellow-100 text-yellow-800',
    url: 'bg-indigo-100 text-indigo-800',
    color: 'bg-pink-100 text-pink-800'
  }
  return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800'
}

const getTypeLabel = (type: string) => {
  const labels = {
    text: 'Texte',
    rich_text: 'Texte riche',
    image: 'Image',
    number: 'Nombre',
    url: 'URL',
    color: 'Couleur'
  }
  return labels[type as keyof typeof labels] || type
}

// Watch for image URL changes to reset error state
watch(() => localContent.value.value, () => {
  if (localContent.value.type === 'image') {
    imageError.value = false
  }
})
</script>