<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div class="text-center">
        <div class="flex justify-center mb-6">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
        <h2 class="text-xl font-semibold text-gray-900">Finalisation de la connexion</h2>
        <p class="mt-2 text-gray-600">
          Connexion en cours avec votre compte Google...
        </p>
      </div>
      
      <div v-if="error" class="bg-red-50 border border-red-200 rounded-md p-4">
        <div class="flex">
          <div class="ml-3">
            <h3 class="text-sm font-medium text-red-800">
              Erreur de connexion
            </h3>
            <div class="mt-2 text-sm text-red-700">
              <p>{{ error }}</p>
            </div>
            <div class="mt-4">
              <router-link 
                to="/login" 
                class="text-sm font-medium text-red-800 hover:text-red-600 underline"
              >
                Retour à la connexion
              </router-link>
            </div>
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
import { googleOAuthService } from '@/config/google-oauth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const appStore = useAppStore()

const error = ref<string | null>(null)

const handleGoogleCallback = async () => {
  try {
    const code = route.query.code as string
    const state = route.query.state as string
    const errorParam = route.query.error as string

    if (errorParam) {
      throw new Error(`Google OAuth error: ${errorParam}`)
    }

    if (!code) {
      throw new Error('No authorization code received from Google')
    }

    console.log('🔧 Processing Google OAuth callback with code:', code)

    // Exchange code for access token
    const accessToken = await googleOAuthService.exchangeCodeForToken(code)
    console.log('🔧 Access token obtained')

    // Get user info from Google
    const googleUser = await googleOAuthService.getUserInfo(accessToken)
    console.log('🔧 Google user info:', googleUser)

    // Here we would normally call our backend to create/login the user
    // For now, we'll simulate this by creating a local user session
    const userData = {
      id: googleUser.id,
      name: googleUser.name,
      email: googleUser.email,
      role: 'Membre', // Default role for Google OAuth users
      active: true,
      created_at: new Date().toISOString(),
      last_login: new Date().toISOString()
    }

    // Simulate successful authentication
    const success = await authStore.loginWithGoogle(userData, accessToken)
    
    if (success) {
      appStore.showSuccess(`Bienvenue ${googleUser.given_name} !`)
      const redirect = localStorage.getItem('oauth_redirect') || '/dashboard'
      localStorage.removeItem('oauth_redirect')
      router.push(redirect)
    } else {
      throw new Error('Failed to complete authentication')
    }

  } catch (err: any) {
    console.error('Google OAuth callback error:', err)
    error.value = err.message || 'Une erreur est survenue lors de la connexion'
    appStore.showError('Erreur de connexion Google')
  }
}

onMounted(() => {
  handleGoogleCallback()
})
</script>