#!/usr/bin/env tsx

/**
 * Script d'initialisation du contenu par défaut
 * 
 * Ce script initialise la table Baserow (ID: 804) avec le contenu par défaut
 * pour le système de gestion de contenu BreizhTeam.
 * 
 * Usage: npm run init-content
 */

import { contentService } from '../services/content'

async function initializeContent() {
  console.log('🚀 Initialisation du contenu par défaut...')
  
  try {
    // Vérifier si du contenu existe déjà
    const existingContent = await contentService.getContent()
    
    if (existingContent.length > 0) {
      console.log(`⚠️  Du contenu existe déjà (${existingContent.length} éléments)`)
      console.log('Voulez-vous continuer ? Cela ajoutera du contenu supplémentaire.')
      
      // En mode script, on continue automatiquement
      console.log('✅ Continuation automatique en mode script')
    }

    // Initialiser le contenu par défaut
    await contentService.initializeDefaultContent()
    
    console.log('🎉 Contenu par défaut initialisé avec succès !')
    
    // Afficher un résumé
    const finalContent = await contentService.getContent()
    const categories = [...new Set(finalContent.map(c => c.category))]
    const pages = [...new Set(finalContent.map(c => c.page))]
    
    console.log('\n📊 Résumé :')
    console.log(`   • Total d'éléments : ${finalContent.length}`)
    console.log(`   • Catégories : ${categories.join(', ')}`)
    console.log(`   • Pages : ${pages.join(', ')}`)
    
    console.log('\n🔗 Accès :')
    console.log('   • Interface d\'administration : /admin (onglet "Gestion du Contenu")')
    console.log('   • Éditeur de contenu : /content-manager')
    
  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation :', error)
    process.exit(1)
  }
}

// Vérifier si le script est exécuté directement
if (require.main === module) {
  initializeContent()
    .then(() => {
      console.log('\n✅ Script terminé avec succès')
      process.exit(0)
    })
    .catch((error) => {
      console.error('\n❌ Script échoué :', error)
      process.exit(1)
    })
}

export { initializeContent }