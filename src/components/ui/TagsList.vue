<template>
  <div class="space-y-4">
    <!-- Tags affichés sur une carte -->
    <div v-if="displayMode === 'card' && tags.length > 0" class="bg-gradient-to-br from-primary-50 to-blue-50 p-4 rounded-xl border border-primary-100">
      <h4 class="text-sm font-semibold text-primary-800 mb-3 flex items-center">
        <Tag class="w-4 h-4 mr-2" />
        Étiquettes
      </h4>
      <div class="flex flex-wrap gap-2">
        <div 
          v-for="tag in tags" 
          :key="tag"
          class="group relative inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 transform hover:scale-105 hover:shadow-md"
          :class="getTagStyle(tag)"
        >
          <Sparkles class="w-3 h-3 mr-1.5 opacity-70" />
          <span>{{ tag }}</span>
          <div class="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-300"></div>
        </div>
      </div>
    </div>

    <!-- Tags filtrables (mode boutons) -->
    <div v-if="displayMode === 'filter' && allTags.length > 0" class="space-y-3">
      <div class="flex items-center justify-between">
        <h4 class="text-sm font-semibold text-gray-700 flex items-center">
          <Filter class="w-4 h-4 mr-2 text-primary-600" />
          Filtrer par étiquettes
        </h4>
        <button 
          v-if="selectedTags.length > 0"
          @click="clearFilters"
          class="text-xs text-gray-500 hover:text-red-600 transition-colors flex items-center"
        >
          <X class="w-3 h-3 mr-1" />
          Tout effacer
        </button>
      </div>
      
      <div class="flex flex-wrap gap-2">
        <button
          v-for="tag in allTags"
          :key="tag"
          @click="toggleTag(tag)"
          class="group relative overflow-hidden inline-flex items-center px-4 py-2 text-sm font-medium rounded-full border-2 transition-all duration-200 transform hover:scale-105"
          :class="[
            selectedTags.includes(tag)
              ? 'bg-gradient-to-r from-primary-600 to-primary-700 border-primary-600 text-white shadow-lg shadow-primary-500/25'
              : 'bg-white border-gray-200 text-gray-700 hover:border-primary-300 hover:text-primary-700 hover:shadow-md'
          ]"
        >
          <!-- Animated background for selected state -->
          <div 
            v-if="selectedTags.includes(tag)"
            class="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          ></div>
          
          <!-- Icon animation -->
          <div class="relative flex items-center">
            <Hash 
              :class="[
                'w-3 h-3 mr-1.5 transition-transform duration-200',
                selectedTags.includes(tag) ? 'text-white' : 'text-gray-400'
              ]" 
            />
            <span class="relative">{{ tag }}</span>
            
            <!-- Check icon for selected -->
            <div 
              v-if="selectedTags.includes(tag)"
              class="ml-2 transform transition-all duration-200"
            >
              <Check class="w-3 h-3 text-white" />
            </div>
          </div>

          <!-- Ripple effect -->
          <div class="absolute inset-0 rounded-full opacity-0 group-active:opacity-30 bg-white transition-opacity duration-75"></div>
        </button>
      </div>

      <!-- Tags sélectionnés summary -->
      <div v-if="selectedTags.length > 0" class="mt-4 p-3 bg-primary-50 rounded-lg border border-primary-200">
        <div class="flex items-center text-sm text-primary-700">
          <Info class="w-4 h-4 mr-2" />
          <span class="font-medium">{{ selectedTags.length }} étiquette{{ selectedTags.length > 1 ? 's' : '' }} sélectionnée{{ selectedTags.length > 1 ? 's' : '' }}</span>
        </div>
      </div>
    </div>

    <!-- Tags en ligne simple -->
    <div v-if="displayMode === 'inline' && tags.length > 0" class="flex flex-wrap gap-1.5">
      <span 
        v-for="tag in tags" 
        :key="tag"
        class="inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-primary-100 to-blue-100 text-primary-800 border border-primary-200 hover:shadow-sm transition-shadow duration-200"
      >
        <Hash class="w-3 h-3 mr-1 opacity-60" />
        {{ tag }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Tag, Sparkles, Filter, X, Hash, Check, Info } from 'lucide-vue-next'

interface Props {
  tags?: string[]
  allTags?: string[]
  selectedTags?: string[]
  displayMode?: 'card' | 'filter' | 'inline'
}

const props = withDefaults(defineProps<Props>(), {
  tags: () => [],
  allTags: () => [],
  selectedTags: () => [],
  displayMode: 'inline'
})

const emit = defineEmits<{
  'toggle-tag': [tag: string]
  'clear-filters': []
}>()

// Couleurs dynamiques pour les tags
const tagColors = [
  'bg-gradient-to-r from-pink-500 to-rose-500 text-white',
  'bg-gradient-to-r from-purple-500 to-indigo-500 text-white', 
  'bg-gradient-to-r from-blue-500 to-cyan-500 text-white',
  'bg-gradient-to-r from-green-500 to-emerald-500 text-white',
  'bg-gradient-to-r from-yellow-500 to-orange-500 text-white',
  'bg-gradient-to-r from-red-500 to-pink-500 text-white',
  'bg-gradient-to-r from-indigo-500 to-purple-500 text-white',
  'bg-gradient-to-r from-teal-500 to-green-500 text-white'
]

const getTagStyle = (tag: string) => {
  const hash = tag.split('').reduce((a, b) => a + b.charCodeAt(0), 0)
  return tagColors[hash % tagColors.length]
}

const toggleTag = (tag: string) => {
  emit('toggle-tag', tag)
}

const clearFilters = () => {
  emit('clear-filters')
}
</script>

<style scoped>
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.animate-shimmer {
  animation: shimmer 1.5s infinite;
}

/* Smooth hover transitions */
.group:hover .w-3 {
  transform: rotate(360deg);
  transition: transform 0.3s ease-in-out;
}

/* Pulse effect for selected tags */
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); }
  50% { box-shadow: 0 0 0 8px rgba(59, 130, 246, 0); }
}
</style>