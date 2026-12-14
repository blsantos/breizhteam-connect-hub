<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full text-center">
      <div class="mb-8">
        <h1 class="text-9xl font-bold text-gray-300">404</h1>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Page non trouvée</h2>
        <p class="text-gray-600 mb-8">
          Désolé, nous n'avons pas pu trouver la page que vous recherchez.
        </p>
      </div>
      
      <div class="space-y-4">
        <router-link
          to="/"
          class="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          Retour à l'accueil
        </router-link>
        
        <div class="text-center">
          <button
            @click="$router.back()"
            class="text-sm text-gray-500 hover:text-gray-700"
          >
            ← Retour à la page précédente
          </button>
        </div>
      </div>
    </div>
  </div>
</template>