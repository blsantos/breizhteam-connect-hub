#!/usr/bin/env tsx

/**
 * Script de test pour vérifier le système de contenu
 */

import { baserowService } from '../services/baserow'
import { contentService } from '../services/content'

async function testContentSystem() {
  console.log('🧪 Test du système de contenu...')
  
  try {
    // 1. Test de connexion Baserow
    console.log('\n1️⃣ Test de connexion Baserow...')
    const isConnected = await baserowService.testConnection()
    console.log(isConnected ? '✅ Connexion OK' : '❌ Connexion échouée')
    
    if (!isConnected) {
      console.log('❌ Impossible de continuer sans connexion Baserow')
      return
    }

    // 2. Test d'accès à la table 804
    console.log('\n2️⃣ Test d\'accès à la table de contenu (ID: 804)...')
    try {
      const records = await baserowService.getRecords('804', {}, 1, 5)
      console.log(`✅ Table accessible, ${records.results?.length || records.length || 0} enregistrements trouvés`)
      console.log('Premiers enregistrements:', JSON.stringify(records, null, 2))
    } catch (error) {
      console.log('❌ Table non accessible:', error.message)
      console.log('💡 Vous devez créer la table 804 dans Baserow avec les champs suivants:')
      console.log('   - field_7869: key (Texte)')
      console.log('   - field_7870: value (Texte long)')
      console.log('   - field_7871: type (Sélection)')
      console.log('   - field_7872: defaultValue (Texte long)')
      console.log('   - field_7873: description (Texte)')
      console.log('   - field_7874: category (Texte)')
      console.log('   - field_7875: page (Texte)')
      console.log('   - field_7876: order (Nombre)')
      console.log('   - field_7877: lastUpdated (Date)')
      console.log('   - field_7878: updatedBy (Texte)')
      return
    }

    // 3. Test du service de contenu
    console.log('\n3️⃣ Test du service de contenu...')
    try {
      const content = await contentService.getContent()
      console.log(`✅ Service de contenu OK, ${content.length} éléments chargés`)
      
      if (content.length === 0) {
        console.log('💡 Aucun contenu trouvé. Initialisation du contenu par défaut...')
        await contentService.initializeDefaultContent()
        const newContent = await contentService.getContent()
        console.log(`✅ ${newContent.length} éléments de contenu initialisés`)
      }
    } catch (error) {
      console.log('❌ Service de contenu échoué:', error.message)
      return
    }

    // 4. Test d'un composable
    console.log('\n4️⃣ Test d\'un exemple de contenu...')
    try {
      const heroTitle = await contentService.getContentByKey('hero_title')
      if (heroTitle) {
        console.log(`✅ Contenu trouvé: "${heroTitle.key}" = "${heroTitle.value}"`)
      } else {
        console.log('⚠️  Contenu hero_title non trouvé')
      }
    } catch (error) {
      console.log('❌ Test contenu échoué:', error.message)
    }

    console.log('\n🎉 Test terminé avec succès!')
    
  } catch (error) {
    console.error('❌ Erreur générale:', error)
  }
}

// Exécuter le test
if (require.main === module) {
  testContentSystem()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error('❌ Test échoué:', error)
      process.exit(1)
    })
}

export { testContentSystem }