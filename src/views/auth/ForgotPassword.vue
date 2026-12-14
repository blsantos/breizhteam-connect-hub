<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <div class="flex justify-center">
          <img class="h-12 w-auto" src="/logo.svg" alt="Breizhteam Connections" />
        </div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Mot de passe oublié
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          Entrez votre adresse email pour recevoir un lien de réinitialisation
        </p>
      </div>
      
      <form class="mt-8 space-y-6" @submit.prevent="handleSubmit">
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700">
            Adresse email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            v-model="form.email"
            class="input-field"
            :class="{ 'border-red-300': errors.email }"
            placeholder="votre@email.com"
          />
          <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ errors.email }}</p>
        </div>

        <div>
          <button
            type="submit"
            :disabled="loading || sent"
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <span v-if="loading" class="absolute left-0 inset-y-0 flex items-center pl-3">
              <div class="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            </span>
            {{ loading ? 'Envoi...' : sent ? 'Email envoyé ✓' : 'Envoyer le lien' }}
          </button>
        </div>

        <div v-if="sent" class="rounded-md bg-green-50 p-4">
          <div class="flex">
            <svg class="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <div class="ml-3">
              <p class="text-sm font-medium text-green-800">
                Email envoyé avec succès !
              </p>
              <p class="mt-1 text-sm text-green-700">
                Vérifiez votre boîte mail et suivez les instructions pour réinitialiser votre mot de passe.
              </p>
            </div>
          </div>
        </div>

        <div class="text-center space-y-2">
          <p class="text-sm text-gray-600">
            <router-link to="/login" class="font-medium text-primary-600 hover:text-primary-500">
              ← Retour à la connexion
            </router-link>
          </p>
          <p class="text-sm text-gray-600">
            Pas encore de compte ?
            <router-link to="/register" class="font-medium text-primary-600 hover:text-primary-500">
              S'inscrire
            </router-link>
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const loading = computed(() => appStore.loading)

const form = ref({
  email: ''
})

const errors = ref({
  email: ''
})

const sent = ref(false)

const validateForm = () => {
  errors.value = { email: '' }
  let isValid = true

  if (!form.value.email) {
    errors.value.email = 'L\'email est requis'
    isValid = false
  } else if (!/\S+@\S+\.\S+/.test(form.value.email)) {
    errors.value.email = 'L\'email n\'est pas valide'
    isValid = false
  }

  return isValid
}

const handleSubmit = async () => {
  if (!validateForm()) return

  try {
    appStore.setLoading(true)
    
    // Simulate API call for password reset
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    sent.value = true
    appStore.showSuccess('Lien de réinitialisation envoyé !')
    
  } catch (error: any) {
    appStore.showError(error.message || 'Erreur lors de l\'envoi de l\'email')
  } finally {
    appStore.setLoading(false)
  }
}
</script>