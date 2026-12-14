<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">Gestion du Contenu</h1>
        <p class="mt-2 text-gray-600">
          Modifiez les textes, images et autres éléments de votre site en temps réel
        </p>
      </div>

      <!-- Actions -->
      <div class="mb-6 flex justify-between items-center">
        <div class="flex space-x-4">
          <select
            v-model="selectedPage"
            @change="filterContent"
            class="rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          >
            <option value="">Toutes les pages</option>
            <option value="home">Accueil</option>
            <option value="members">Membres</option>
            <option value="venues">Lieux</option>
            <option value="events">Événements</option>
          </select>
          
          <select
            v-model="selectedCategory"
            @change="filterContent"
            class="rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          >
            <option value="">Toutes les catégories</option>
            <option value="hero">Hero</option>
            <option value="features">Fonctionnalités</option>
            <option value="stats">Statistiques</option>
            <option value="cta">Call-to-Action</option>
            <option value="navigation">Navigation</option>
            <option value="footer">Pied de page</option>
          </select>
        </div>

        <div class="flex space-x-2">
          <button
            @click="refreshContent"
            :disabled="loading"
            class="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
          >
            <ArrowPathIcon class="h-5 w-5 mr-2" :class="{ 'animate-spin': loading }" />
            Actualiser
          </button>
          
          <button
            @click="showCreateModal = true"
            class="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <PlusIcon class="h-5 w-5 mr-2" />
            Nouveau contenu
          </button>
        </div>
      </div>

      <!-- Content Grid -->
      <div v-if="loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <p class="mt-2 text-gray-500">Chargement du contenu...</p>
      </div>

      <div v-else-if="filteredCategories.length === 0" class="text-center py-12">
        <DocumentIcon class="mx-auto h-12 w-12 text-gray-400" />
        <h3 class="mt-2 text-sm font-medium text-gray-900">Aucun contenu</h3>
        <p class="mt-1 text-sm text-gray-500">Commencez par créer un nouveau bloc de contenu.</p>
      </div>

      <div v-else class="space-y-8">
        <div v-for="category in filteredCategories" :key="category.name" class="bg-white shadow rounded-lg overflow-hidden">
          <!-- Category Header -->
          <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h3 class="text-lg font-medium text-gray-900 capitalize">{{ category.name }}</h3>
            <p class="text-sm text-gray-500">{{ category.description }}</p>
          </div>

          <!-- Content Blocks -->
          <div class="divide-y divide-gray-200">
            <div
              v-for="block in category.blocks"
              :key="block.id"
              class="px-6 py-4 hover:bg-gray-50 transition-colors"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1 min-w-0">
                  <div class="flex items-center mb-2">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                          :class="getTypeColor(block.type)">
                      {{ getTypeLabel(block.type) }}
                    </span>
                    <span class="ml-2 text-sm text-gray-500">{{ block.key }}</span>
                    <span class="ml-2 text-xs text-gray-400">{{ block.page }}</span>
                  </div>
                  
                  <p class="text-sm font-medium text-gray-900 mb-1">{{ block.description }}</p>
                  
                  <div class="text-sm text-gray-600">
                    <template v-if="block.type === 'image'">
                      <img v-if="block.value" :src="block.value" alt="Preview" class="h-16 w-16 object-cover rounded" />
                      <span v-else class="text-gray-400">Aucune image</span>
                    </template>
                    <template v-else-if="block.type === 'rich_text'">
                      <div class="max-w-md truncate" v-html="block.value"></div>
                    </template>
                    <template v-else>
                      <span class="max-w-md truncate block">{{ block.value || 'Vide' }}</span>
                    </template>
                  </div>
                  
                  <div class="mt-2 text-xs text-gray-400">
                    Modifié le {{ formatDate(block.lastUpdated) }} par {{ block.updatedBy }}
                  </div>
                </div>

                <div class="flex items-center space-x-2 ml-4">
                  <button
                    @click="editContent(block)"
                    class="text-gray-400 hover:text-primary-600 transition-colors"
                  >
                    <PencilIcon class="h-5 w-5" />
                  </button>
                  
                  <button
                    @click="resetContent(block)"
                    class="text-gray-400 hover:text-yellow-600 transition-colors"
                    title="Restaurer la valeur par défaut"
                  >
                    <ArrowUturnLeftIcon class="h-5 w-5" />
                  </button>
                  
                  <button
                    @click="deleteContent(block)"
                    class="text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <TrashIcon class="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Edit Modal -->
      <ContentEditModal
        v-if="editingContent"
        :content="editingContent"
        @save="saveContent"
        @cancel="editingContent = null"
      />

      <!-- Create Modal -->
      <ContentCreateModal
        v-if="showCreateModal"
        @save="createContent"
        @cancel="showCreateModal = false"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  ArrowPathIcon,
  DocumentIcon,
  ArrowUturnLeftIcon
} from '@heroicons/vue/24/outline'
import { contentService, type ContentBlock, type ContentCategory } from '@/services/content'
import ContentEditModal from '@/components/ContentEditModal.vue'
import ContentCreateModal from '@/components/ContentCreateModal.vue'

// State
const loading = ref(false)
const categories = ref<ContentCategory[]>([])
const selectedPage = ref('')
const selectedCategory = ref('')
const editingContent = ref<ContentBlock | null>(null)
const showCreateModal = ref(false)

// Computed
const filteredCategories = computed(() => {
  let filtered = categories.value

  if (selectedPage.value) {
    filtered = filtered.map(cat => ({
      ...cat,
      blocks: cat.blocks.filter(block => block.page === selectedPage.value)
    })).filter(cat => cat.blocks.length > 0)
  }

  if (selectedCategory.value) {
    filtered = filtered.filter(cat => cat.name === selectedCategory.value)
  }

  return filtered
})

// Methods
const loadContent = async () => {
  loading.value = true
  try {
    categories.value = await contentService.getContentForAdmin()
  } catch (error) {
    console.error('Erreur lors du chargement du contenu:', error)
  } finally {
    loading.value = false
  }
}

const refreshContent = () => {
  loadContent()
}

const filterContent = () => {
  // La filtration est gérée par les computed properties
}

const editContent = (content: ContentBlock) => {
  editingContent.value = { ...content }
}

const saveContent = async (updatedContent: ContentBlock) => {
  try {
    await contentService.updateContent(updatedContent.id, updatedContent)
    editingContent.value = null
    await loadContent() // Recharger pour voir les modifications
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error)
    alert('Erreur lors de la sauvegarde du contenu')
  }
}

const createContent = async (newContent: Omit<ContentBlock, 'id' | 'lastUpdated' | 'updatedBy'>) => {
  try {
    await contentService.createContent(newContent)
    showCreateModal.value = false
    await loadContent() // Recharger pour voir le nouveau contenu
  } catch (error) {
    console.error('Erreur lors de la création:', error)
    alert('Erreur lors de la création du contenu')
  }
}

const resetContent = async (content: ContentBlock) => {
  if (confirm(`Êtes-vous sûr de vouloir restaurer la valeur par défaut pour "${content.key}" ?`)) {
    try {
      await contentService.updateContent(content.id, { value: content.defaultValue })
      await loadContent()
    } catch (error) {
      console.error('Erreur lors de la réinitialisation:', error)
      alert('Erreur lors de la réinitialisation du contenu')
    }
  }
}

const deleteContent = async (content: ContentBlock) => {
  if (confirm(`Êtes-vous sûr de vouloir supprimer "${content.key}" ? Cette action est irréversible.`)) {
    try {
      await contentService.deleteContent(content.id)
      await loadContent()
    } catch (error) {
      console.error('Erreur lors de la suppression:', error)
      alert('Erreur lors de la suppression du contenu')
    }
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

const formatDate = (dateString: string) => {
  if (!dateString) return 'Jamais'
  return new Date(dateString).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Lifecycle
onMounted(() => {
  loadContent()
})
</script>