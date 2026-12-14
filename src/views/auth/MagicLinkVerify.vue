<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div class="text-center">
        <!-- Loading state -->
        <div v-if="!processed" class="space-y-4">
          <div class="flex justify-center mb-6">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
          <h2 class="text-xl font-semibold text-gray-900">Vérification du lien magique</h2>
          <p class="text-gray-600">
            🌊 Connexion en cours...
          </p>
        </div>
        
        <!-- Success state -->
        <div v-else-if="success" class="space-y-6">
          <div class="text-6xl text-green-500 mb-4">✨</div>
          <div>
            <h2 class="text-2xl font-bold text-gray-900">Connexion réussie !</h2>
            <p class="mt-2 text-gray-600">
              Bienvenue {{ userName }} ! Redirection en cours...
            </p>
          </div>
          
          <div class="bg-green-50 border border-green-200 rounded-md p-4">
            <div class="text-sm text-green-700">
              <p>🎉 Vous êtes maintenant connecté</p>
              <p>🔐 Connexion sécurisée via lien magique</p>
              <p>➡️ Redirection automatique dans {{ countdown }} secondes</p>
            </div>
          </div>

          <router-link 
            :to="redirectUrl || '/dashboard'" 
            class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors"
          >
            Accéder au tableau de bord maintenant
          </router-link>
        </div>
        
        <!-- Error state -->
        <div v-else class="space-y-6">
          <div class="text-6xl text-red-500 mb-4">❌</div>
          <div>
            <h2 class="text-2xl font-bold text-gray-900">Lien magique invalide</h2>
            <p class="mt-2 text-gray-600">{{ errorMessage }}</p>
          </div>
          
          <div class="bg-red-50 border border-red-200 rounded-md p-4">
            <div class="text-sm text-red-700">
              <p><strong>Causes possibles :</strong></p>
              <ul class="mt-2 list-disc list-inside space-y-1">
                <li>Le lien a expiré (24h maximum)</li>
                <li>Le lien a déjà été utilisé</li>
                <li>Le lien est invalide ou corrompu</li>
              </ul>
            </div>
          </div>

          <div class="space-y-3">
            <router-link 
              to="/auth/magic-link"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors"
            >
              🌊 Demander un nouveau lien magique
            </router-link>
            <br>
            <router-link 
              to="/login"
              class="text-sm text-gray-600 hover:text-gray-500"
            >
              Retour à la connexion classique
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAppStore } from '@/stores/app'
import { magicLinkService } from '@/services/magic-link'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const appStore = useAppStore()

const processed = ref(false)
const success = ref(false)
const errorMessage = ref('')
const userName = ref('')
const redirectUrl = ref('/dashboard')
const countdown = ref(5)

const verifyMagicLink = async () => {
  try {
    const token = route.query.token as string

    if (!token) {
      throw new Error('Aucun token fourni dans le lien')
    }

    console.log('🔧 Verifying magic link token:', token)

    // Verify the magic link
    const result = await magicLinkService.verifyMagicLink(token)

    if (!result.valid) {
      throw new Error('Le lien magique est invalide, expiré ou déjà utilisé')
    }

    if (!result.user) {
      throw new Error('Utilisateur introuvable')
    }

    // Create user session
    const userData = {
      id: result.user.id.toString(),
      name: `${result.user.prenom} ${result.user.nom}`.trim(),
      email: result.user.email,
      role: result.user.type || 'Membre',
      active: true,
      created_at: result.user.dateCreation || new Date().toISOString(),
      last_login: new Date().toISOString()
    }

    // Create session token for magic link authentication
    const sessionToken = `magic_${Date.now()}_${result.user.id}`

    // Authenticate user
    authStore.saveAuth(sessionToken, userData)
    
    success.value = true
    userName.value = userData.name
    redirectUrl.value = result.redirectUrl || '/dashboard'

    appStore.showSuccess(`Bienvenue ${result.user.prenom} !`)

    // Start countdown and auto-redirect
    startCountdown()

  } catch (error: any) {
    console.error('Magic link verification error:', error)
    success.value = false
    errorMessage.value = error.message || 'Erreur lors de la vérification du lien magique'
    appStore.showError('Lien magique invalide')
  } finally {
    processed.value = true
  }
}

const startCountdown = () => {
  const interval = setInterval(() => {
    countdown.value--
    
    if (countdown.value <= 0) {
      clearInterval(interval)
      router.push(redirectUrl.value)
    }
  }, 1000)

  // Also redirect immediately if user navigates away and back
  setTimeout(() => {
    if (success.value) {
      router.push(redirectUrl.value)
    }
  }, 5000)
}

onMounted(() => {
  verifyMagicLink()
})
</script>