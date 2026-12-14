<template>
  <div>
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div class="absolute inset-0 bg-black opacity-20"></div>
      <div class="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            <span class="block">{{ heroContent.title.value }}</span>
            <span class="block text-primary-200">{{ heroContent.subtitle.value }}</span>
          </h1>
          <p class="mt-6 max-w-2xl mx-auto text-xl text-primary-100" v-html="heroContent.description.value">
          </p>
          <div class="mt-8 flex justify-center space-x-4">
            <router-link
              v-if="!isAuthenticated"
              to="/register"
              class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 transition-colors duration-200"
            >
              🎯 S'inscrire
            </router-link>
            <router-link
              v-else
              to="/dashboard"
              class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 transition-colors duration-200"
            >
              Accéder au tableau de bord
            </router-link>
            <router-link
              to="/events"
              class="inline-flex items-center px-6 py-3 border-2 border-white text-base font-medium rounded-md text-white hover:bg-white hover:text-primary-600 transition-colors duration-200"
            >
              ♥ Prochains RDV
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h2 class="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            {{ featuresContent.title.value }}
          </h2>
          <p class="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            {{ featuresContent.subtitle.value }}
          </p>
        </div>

        <div class="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div class="text-center">
            <div class="flex justify-center">
              <div class="text-6xl text-primary-600">⎈</div>
            </div>
            <h3 class="mt-4 text-2xl font-bold text-gray-900">{{ featuresContent.membersTitle.value }}</h3>
            <p class="mt-2 text-base text-gray-500" v-html="featuresContent.membersDescription.value">
            </p>
            <div class="mt-4">
              <router-link to="/members" class="text-primary-600 hover:text-primary-800 font-medium">
                ⎈ Les Navigateurs d'Affaires →
              </router-link>
            </div>
          </div>

          <div class="text-center">
            <div class="flex justify-center">
              <div class="text-6xl text-primary-600">♖</div>
            </div>
            <h3 class="mt-4 text-2xl font-bold text-gray-900">Les Hôtes</h3>
            <p class="mt-2 text-base text-gray-500">
              Découvrez les lieux emblématiques qui nous accueillent, nos 'Havres de Connexions'. Des bars et restaurants sélectionnés pour leur atmosphère unique, propice à l'échange et à la collaboration.
            </p>
            <div class="mt-4">
              <router-link to="/venues" class="text-primary-600 hover:text-primary-800 font-medium">
                ♖ Les Phares du Networking →
              </router-link>
            </div>
          </div>

          <div class="text-center">
            <div class="flex justify-center">
              <div class="text-6xl text-primary-600">♥</div>
            </div>
            <h3 class="mt-4 text-2xl font-bold text-gray-900">Les Événements</h3>
            <p class="mt-2 text-base text-gray-500">
              Participez à nos rencontres mensuelles où chaque poignée de main ouvre un horizon de possibilités. L'agenda de nos rendez-vous, 'Les Escales de Brocéliande', est conçu pour vous inspirer et vous propulser vers de nouvelles collaborations.
            </p>
            <div class="mt-4">
              <router-link to="/events" class="text-primary-600 hover:text-primary-800 font-medium">
                ♥ Prochains RDV →
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-16 bg-primary-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h2 class="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            {{ statsContent.title.value }}
          </h2>
        </div>
        
        <div class="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div class="text-center">
            <div class="text-4xl font-extrabold text-primary-600">{{ statsContent.members.value }}+</div>
            <div class="mt-2 text-lg font-medium text-gray-900">Membres Actifs</div>
          </div>
          <div class="text-center">
            <div class="text-4xl font-extrabold text-primary-600">{{ statsContent.events.value }}+</div>
            <div class="mt-2 text-lg font-medium text-gray-900">Événements Organisés</div>
          </div>
          <div class="text-center">
            <div class="text-4xl font-extrabold text-primary-600">{{ statsContent.connections.value }}+</div>
            <div class="mt-2 text-lg font-medium text-gray-900">Connexions Créées</div>
          </div>
          <div class="text-center">
            <div class="text-4xl font-extrabold text-primary-600">{{ statsContent.countries.value }}+</div>
            <div class="mt-2 text-lg font-medium text-gray-900">Pays Représentés</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-extrabold text-white sm:text-4xl">
          <span class="block">Prêt à développer votre réseau ?</span>
          <span class="block text-primary-400">Rejoignez-nous dès maintenant.</span>
        </h2>
        <p class="mt-4 text-lg text-gray-300">
          Commencez à créer des opportunités d'affaires dès aujourd'hui
        </p>
        <div class="mt-8">
          <router-link
            v-if="!isAuthenticated"
            to="/register"
            class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-gray-900 bg-primary-400 hover:bg-primary-300 transition-colors duration-200"
          >
            S'inscrire gratuitement
          </router-link>
          <router-link
            v-else
            to="/dashboard"
            class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-gray-900 bg-primary-400 hover:bg-primary-300 transition-colors duration-200"
          >
            Accéder au tableau de bord
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useHeroContent, useFeaturesContent, useStatsContent, useContent } from '@/composables/useContent'

const authStore = useAuthStore()
const isAuthenticated = computed(() => authStore.isAuthenticated)

// Dynamic content from CMS
const { loadContent } = useContent()
const heroContent = useHeroContent()
const featuresContent = useFeaturesContent()
const statsContent = useStatsContent()

// Load content on component mount
onMounted(async () => {
  await loadContent()
})
</script>