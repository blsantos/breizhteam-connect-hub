# 🚀 Guide de Configuration - Système de Contenu BreizhTeam

## ❓ Problème: "Je ne vois rien"

Si le système de contenu ne fonctionne pas, suivez ce guide étape par étape.

## 🔍 Diagnostic

### 1. Vérifier la configuration Baserow

Assurez-vous que votre fichier `.env` contient :

```env
VITE_BASEROW_URL=https://votre-baserow.com
VITE_BASEROW_TOKEN=votre-token-api
VITE_BASEROW_DATABASE_ID=votre-database-id
```

### 2. Vérifier l'accès debug

1. **Allez sur le site web**
2. **Appuyez sur `Ctrl + Shift + D`** ou **cliquez sur le bouton 🔧** en bas à droite
3. **Regardez les erreurs** dans le panneau de debug

## 🛠️ Solutions par ordre de priorité

### Solution A: Créer la table Baserow manquante

La table ID **804** doit exister dans Baserow avec ces champs exacts :

| Nom du champ | ID Baserow | Type | Description |
|--------------|------------|------|-------------|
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

#### Étapes pour créer la table :

1. **Aller dans Baserow**
2. **Créer une nouvelle table** nommée "Contenu Dynamique"
3. **Noter l'ID de la table** (doit être 804)
4. **Créer chaque champ** avec le bon type
5. **Noter les IDs des champs** (doivent correspondre)

### Solution B: Initialiser le contenu par défaut

Une fois la table créée :

```bash
# Dans le terminal du projet
cd /root/brasil-connect-hub
npm run dev
```

Puis sur le site :
1. **Aller sur `/admin`**
2. **Onglet "Gestion du Contenu"**
3. **Cliquer "Ouvrir l'éditeur"**
4. **Si vide, cliquer "Nouveau contenu"** pour créer manuellement

### Solution C: Test de diagnostic complet

```bash
# Exécuter le script de test
cd /root/brasil-connect-hub
npx tsx src/scripts/testContent.ts
```

Ce script va :
- ✅ Tester la connexion Baserow
- ✅ Vérifier l'accès à la table 804
- ✅ Tester le service de contenu
- ✅ Initialiser le contenu si nécessaire

## 🎯 Vérifications rapides

### ✅ Checklist de fonctionnement

- [ ] Table 804 existe dans Baserow
- [ ] Champs avec les bons IDs (field_7869 à field_7878)
- [ ] Token API Baserow valide
- [ ] Connexion réseau OK
- [ ] Au moins un enregistrement dans la table
- [ ] Page d'accueil charge les composables
- [ ] Panneau debug accessible (Ctrl+Shift+D)

### 🔧 Test manuel rapide

1. **Ouvrir la console navigateur** (F12)
2. **Aller sur la page d'accueil** 
3. **Chercher des erreurs** liées à "content" ou "baserow"
4. **Tester**: `window.contentService?.getContent()` dans la console

## 📞 Support technique

### Si ça ne marche toujours pas :

1. **Copier les erreurs** du panneau debug
2. **Copier les erreurs** de la console navigateur  
3. **Vérifier les logs** du serveur Baserow
4. **Partager** ces informations pour diagnostic

### Informations utiles pour le debug :

```javascript
// Dans la console navigateur
console.log('Environment:', import.meta.env)
console.log('Baserow URL:', import.meta.env.VITE_BASEROW_URL)
console.log('Has Token:', !!import.meta.env.VITE_BASEROW_TOKEN)
```

## 🚀 Une fois que ça marche

1. **Aller sur `/content-manager`**
2. **Modifier le titre** de la page d'accueil
3. **Sauvegarder**
4. **Vérifier** que le changement apparaît
5. **🎉 Félicitations !**

---

## 💡 Conseils

- **Commencez petit** : Créez 1-2 éléments de contenu pour tester
- **Utilisez le debug** : Le panneau 🔧 est votre ami
- **Respectez les IDs** : Les field_XXXX doivent être exacts
- **Patientez** : Baserow peut prendre quelques secondes à répondre

**Le système est conçu pour être robuste et vous guider vers la solution !**