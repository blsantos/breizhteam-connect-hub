# 📝 Système de Gestion de Contenu - BreizhTeam Connections

## 🎯 Vue d'ensemble

Ce système de gestion de contenu (CMS) vous permet de modifier facilement les textes, images et autres éléments du site BreizhTeam Connections sans avoir besoin de connaissances techniques ou d'accès au code.

## 🚀 Accès rapide

- **Interface d'administration** : `/admin` → Onglet "Gestion du Contenu"
- **Éditeur de contenu** : `/content-manager`
- **Table Baserow** : ID 804 (gestion automatique)

## 📋 Fonctionnalités

### ✅ Ce que vous pouvez faire

- **Modifier les titres** de toutes les pages
- **Changer les descriptions** et textes explicatifs
- **Mettre à jour les statistiques** (nombres de membres, événements, etc.)
- **Modifier les URLs** et liens
- **Changer les couleurs** du thème
- **Remplacer les images** (via URLs)
- **Organiser le contenu** par catégories et pages
- **Restaurer les valeurs par défaut** en un clic
- **Prévisualiser les modifications** en temps réel

### 🔧 Types de contenu supportés

| Type | Description | Exemple |
|------|-------------|---------|
| **Texte** | Texte simple | "Bienvenue sur BreizhTeam" |
| **Texte riche** | HTML autorisé | `"<strong>Bienvenue</strong> sur <em>BreizhTeam</em>"` |
| **Nombre** | Valeurs numériques | 1250, 180, 5600 |
| **URL** | Liens et adresses | "https://exemple.com" |
| **Image** | Images via URL | "https://cdn.exemple.com/image.jpg" |
| **Couleur** | Codes couleur | "#3B82F6", "rgb(59, 130, 246)" |

## 🗂️ Organisation du contenu

### Par Page
- **home** : Page d'accueil
- **members** : Page des membres
- **venues** : Page des lieux
- **events** : Page des événements
- **about** : Page à propos
- **contact** : Page de contact

### Par Catégorie
- **hero** : Section principale de la page d'accueil
- **features** : Fonctionnalités et piliers
- **stats** : Statistiques et chiffres clés
- **cta** : Appels à l'action
- **navigation** : Éléments de navigation
- **footer** : Pied de page

## 🎨 Guide d'utilisation

### 1. Accéder à l'éditeur

1. Connectez-vous en tant qu'administrateur
2. Allez sur `/admin`
3. Cliquez sur l'onglet "Gestion du Contenu"
4. Cliquez sur "Ouvrir l'éditeur"

### 2. Modifier du contenu

1. **Filtrer** par page ou catégorie si nécessaire
2. **Cliquer sur l'icône crayon** ✏️ à côté de l'élément à modifier
3. **Modifier le contenu** dans la modale qui s'ouvre
4. **Enregistrer** les modifications
5. **Vérifier** que les changements apparaissent sur le site

### 3. Créer du nouveau contenu

1. Cliquer sur **"Nouveau contenu"**
2. Remplir les champs :
   - **Identifiant unique** (ex: `hero_new_title`)
   - **Description** claire
   - **Type** de contenu
   - **Valeur** initiale
   - **Catégorie** et **Page**
3. **Créer** l'élément
4. **Intégrer** dans les composants Vue (nécessite développement)

### 4. Restaurer le contenu

- **Par élément** : Cliquer sur l'icône ↶ pour restaurer la valeur par défaut
- **Globalement** : Utiliser le script d'initialisation (développeur)

## 🔧 Utilisation dans le code

### Composables disponibles

```typescript
import { useContent, useHeroContent, useFeaturesContent, useStatsContent } from '@/composables/useContent'

// Contenu général
const { getContent, loadContent } = useContent()
const title = getContent('hero_title', 'Titre par défaut')

// Contenu spécialisé
const heroContent = useHeroContent()
const featuresContent = useFeaturesContent()
const statsContent = useStatsContent()
```

### Intégration dans les templates

```vue
<template>
  <h1>{{ heroContent.title.value }}</h1>
  <p v-html="heroContent.description.value"></p>
  <div>{{ statsContent.members.value }}+ membres</div>
</template>

<script setup>
import { useHeroContent, useStatsContent } from '@/composables/useContent'

const heroContent = useHeroContent()
const statsContent = useStatsContent()
</script>
```

## 📊 Structure technique

### Service de contenu (`/src/services/content.ts`)
- Gestion des appels API vers Baserow
- Cache intelligent (5 minutes)
- Mapping des données
- CRUD complet

### Composables (`/src/composables/useContent.ts`)
- Interface réactive pour Vue
- Helpers spécialisés par section
- Auto-chargement du contenu

### Interface d'administration
- **ContentManager.vue** : Interface principale
- **ContentEditModal.vue** : Édition d'éléments
- **ContentCreateModal.vue** : Création d'éléments

## 🗄️ Configuration Baserow

### Table 804 - Contenu Dynamique

| Champ | ID | Type | Description |
|-------|----|----|-------------|
| key | field_7869 | Texte | Identifiant unique |
| type | field_7871 | Sélection | Type de contenu |
| value | field_7870 | Texte long | Valeur actuelle |
| defaultValue | field_7872 | Texte long | Valeur par défaut |
| description | field_7873 | Texte | Description |
| category | field_7874 | Texte | Catégorie |
| page | field_7875 | Texte | Page |
| order | field_7876 | Nombre | Ordre |
| lastUpdated | field_7877 | Date | Dernière modification |
| updatedBy | field_7878 | Texte | Modifié par |

## 🚀 Scripts utiles

### Initialisation du contenu par défaut
```bash
npm run init-content
```

### Sauvegarde du contenu
```bash
# À implémenter si nécessaire
npm run backup-content
```

## 🔐 Sécurité et permissions

- **Accès administrateur requis** pour modifier le contenu
- **Sauvegarde automatique** des valeurs par défaut
- **Historique des modifications** (via Baserow)
- **Validation** des types de données

## 🆘 Dépannage

### Le contenu ne s'affiche pas
1. Vérifier la connexion à Baserow
2. Contrôler les permissions d'API
3. Vider le cache (actualiser la page)

### Modifications non sauvegardées
1. Vérifier la connexion internet
2. Contrôler les erreurs dans la console
3. Tenter de recharger la page

### Contenu par défaut manquant
1. Exécuter le script d'initialisation
2. Vérifier la table Baserow ID 804
3. Contacter un développeur si nécessaire

## 🤝 Support

Pour toute question ou problème :
1. Consulter cette documentation
2. Vérifier les logs dans la console navigateur
3. Contacter l'équipe technique

---

**💡 Conseil** : Testez toujours vos modifications sur une page avant de les publier largement !