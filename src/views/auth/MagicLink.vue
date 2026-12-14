<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <div class="text-center mb-8">
          <div class="text-6xl text-primary-600 mb-4">🌊</div>
          <h2 class="text-3xl font-extrabold text-gray-900">
            Lien Magique
          </h2>
          <p class="mt-2 text-sm text-gray-600">
            Connectez-vous sans mot de passe
          </p>
        </div>
      </div>

      <!-- Formulaire de demande -->
      <form v-if="!linkSent" @submit.prevent="handleSubmit" class="mt-8 space-y-6">
        <div class="space-y-4">
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700">
              Adresse email
            </label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              autocomplete="email"
              required
              class="mt-1 appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm"
              :class="{
                'border-red-500': errors.email
              }"
              placeholder="votre@email.com"
            />
            <p v-if="errors.email" class="mt-2 text-sm text-red-600">{{ errors.email }}</p>
          </div>
        </div>

        <div class="bg-blue-50 border border-blue-200 rounded-md p-4">
          <div class="flex">
            <svg class="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
            </svg>
            <div class="ml-3">
              <h3 class="text-sm font-medium text-blue-800">Comment ça marche ?</h3>
              <div class="mt-2 text-sm text-blue-700">
                <p>Nous vous enverrons un lien sécurisé par email. Cliquez dessus pour vous connecter instantanément, sans besoin de mot de passe !</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <button
            type="submit"
            :disabled="loading"
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <span v-if="loading" class="absolute left-0 inset-y-0 flex items-center pl-3">
              <div class="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            </span>
            <span class="absolute left-0 inset-y-0 flex items-center pl-3">
              <svg class="h-5 w-5 text-primary-300 group-hover:text-primary-400" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
            </span>
            {{ loading ? 'Envoi...' : '🌊 Envoyer le lien magique' }}
          </button>
        </div>

        <div class="text-center">
          <router-link to="/login" class="text-sm text-gray-600 hover:text-gray-500">
            Retour à la connexion classique
          </router-link>
        </div>
      </form>

      <!-- Confirmation d'envoi -->
      <div v-else class="text-center space-y-6">
        <div class="text-6xl text-green-500 mb-4">📧</div>
        <div>
          <h3 class="text-lg font-medium text-gray-900">Lien magique envoyé !</h3>
          <p class="mt-2 text-gray-600">
            Consultez votre boîte email <strong>{{ form.email }}</strong>
          </p>
        </div>

        <div class="bg-green-50 border border-green-200 rounded-md p-4">
          <div class="text-sm text-green-700">
            <p>✅ Un lien de connexion sécurisé vous a été envoyé</p>
            <p>⏰ Ce lien expire dans 24 heures</p>
            <p>🔒 Utilisable une seule fois pour votre sécurité</p>
          </div>
        </div>

        <!-- Debug: Show magic link URL in development -->
        <div v-if="magicLinkUrl && isDevelopment" class="bg-yellow-50 border border-yellow-200 rounded-md p-4">
          <h4 class="text-sm font-medium text-yellow-800 mb-2">🔧 Mode Développement</h4>
          <p class="text-xs text-yellow-700 mb-2">Cliquez sur ce lien pour tester :</p>
          <a :href="magicLinkUrl" class="text-sm text-blue-600 hover:text-blue-800 underline break-all">
            {{ magicLinkUrl }}
          </a>
        </div>

        <div class="space-y-2">
          <button
            @click="sendAnother"
            class="text-sm text-primary-600 hover:text-primary-500"
          >
            Renvoyer le lien
          </button>
          <br>
          <router-link to="/login" class="text-sm text-gray-600 hover:text-gray-500">
            Retour à la connexion
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAppStore } from '@/stores/app'
import { magicLinkService } from '@/services/magic-link'

const appStore = useAppStore()

const loading = computed(() => appStore.loading)
const isDevelopment = ref(import.meta.env.DEV)

const form = ref({
  email: ''
})

const errors = ref({
  email: ''
})

const linkSent = ref(false)
const magicLinkUrl = ref<string | null>(null)

const validateForm = () => {
  errors.value = { email: '' }
  let isValid = true

  if (!form.value.email) {
    errors.value.email = 'L\'email est requis'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'Format d\'email invalide'
    isValid = false
  }

  return isValid
}

const handleSubmit = async () => {
  if (!validateForm()) return

  try {
    appStore.setLoading(true)

    // Create magic link
    const token = await magicLinkService.createMagicLink({
      email: form.value.email,
      redirectUrl: '/dashboard'
    })

    // Send magic link email
    const emailSent = await magicLinkService.sendMagicLinkEmail(form.value.email, token)

    if (emailSent) {
      linkSent.value = true
      
      // In development, show the magic link URL
      if (isDevelopment.value) {
        magicLinkUrl.value = magicLinkService.generateMagicLinkUrl(token)
      }

      appStore.showSuccess('Lien magique envoyé avec succès!')
    } else {
      throw new Error('Erreur lors de l\'envoi de l\'email')
    }

  } catch (error: any) {
    console.error('Error requesting magic link:', error)
    appStore.showError(error.message || 'Erreur lors de l\'envoi du lien magique')
  } finally {
    appStore.setLoading(false)
  }
}

const sendAnother = async () => {
  linkSent.value = false
  magicLinkUrl.value = null
  form.value.email = ''
}
</script>