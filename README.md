# 🌊 BreizhTeam Connections

*Plateforme de réseautage professionnel dans l'authentique esprit breton*

**Là où le réseautage prend une nouvelle dimension** ⎈

---

## 📋 Status Actuel

### ✅ **FONCTIONNALITÉS COMPLÈTES**
- **Contenu Authentique Breizhteam** : Pages avec contenu original intégré
- **Interface Responsive** : Design moderne avec Tailwind CSS
- **Navigation Dynamique** : Menu avec icônes bretonnes (⎈♖♥)
- **CRUD Membres** : Création, lecture, modification, suppression
- **Gestion Images** : Logo, photos de profil dynamiques
- **Charte Graphique** : Couleurs et branding depuis Baserow

### 🔄 **EN COURS DE CORRECTION**
- **Interface Admin** : Boutons édition/suppression à debugger
- **Mapping Champs** : Vérification type/status dans Baserow

### 📋 **À DÉVELOPPER**
- **Auth Google** : Connexion OAuth 2.0
- **Lien Magique** : Authentification par email sans mot de passe
- **Images Optimisées** : Hiérarchie photo → profil_img → logo

---

## 🚀 **Démarrage Rapide**

### Développement Local
```bash
npm install
npm run dev
```

### Production Docker
```bash
# Build et déploiement
docker-compose down
docker-compose up -d --build

# Vérifier logs
docker logs brasil-connect-hub
```

### Accès Application
- **URL Production** : `https://breizhconnections.team`
- **Port Direct** : `http://localhost:3001`
- **Interface Admin** : `/admin` (nécessite authentification)

---

## 🏗️ **Architecture Technique**

### Stack Principal
- **Frontend** : Vue 3 + TypeScript + Vite
- **UI** : Tailwind CSS + Headless UI
- **State** : Pinia stores
- **Routing** : Vue Router avec guards
- **Icons** : Heroicons
- **Backend** : Baserow (headless database)

### Structure Projet
```
src/
├── components/          # Composants réutilisables
│   ├── admin/          # Interface administration
│   ├── forms/          # Formulaires
│   └── layout/         # Layout et navigation
├── views/              # Pages principales
│   ├── auth/           # Authentification
│   └── admin/          # Administration
├── services/           # Services API
├── stores/             # Stores Pinia
└── composables/        # Logique réutilisable
```

---

## 🎯 **Pages Principales**

### **Public**
- **`/`** : Page d'accueil Breizhteam
- **`/navigateurs-affaires`** : ⎈ Les Membres (page publique)
- **`/phares-networking`** : ♖ Les Lieux partenaires  
- **`/events`** : ♥ Prochains RDV / Événements

### **Authentifié**
- **`/dashboard`** : Tableau de bord personnel
- **`/profile`** : Gestion profil utilisateur
- **`/messages`** : Système de messagerie
- **`/apps`** : Applications disponibles

### **Administration**
- **`/admin`** : Interface administration complète
  - Gestion membres (CRUD)
  - Statistiques et analytics
  - Gestion des événements
  - Gestion des lieux

---

## 🔧 **Configuration Baserow**

### Tables Principales
- **796** : Participants (membres)
- **797** : Hôtes (lieux partenaires)  
- **798** : Événements (Rendez-vous d'Armorique)
- **805** : Charte graphique (branding)

### Mapping Champs Critiques
```typescript
// Participants (Table 796)
field_7789: email
field_7790: nom  
field_7791: type (Team, Membre, Hôte, Visiteur)
field_7792: prenom
field_7793: entreprise
field_7794: telephone
field_7795: logo
field_7796: photo ⭐ (image profil prioritaire)
field_7800: status (Actif, Inactif)
```

---

## 🐛 **Guide Debug**

### Problèmes Courants

#### **Boutons Admin Non Fonctionnels**
```typescript
// Vérifier dans la console navigateur :
🔧 Editing member: {id: 123, nom: "Test"}
🔧 Delete member clicked: {id: 123, nom: "Test"}

// Si pas de logs → Problème permissions
// Si logs mais pas d'action → Problème handlers
```

#### **Images Non Affichées**
```typescript
// Ordre de priorité actuel :
1. member.photo (field_7796) ⭐ À implémenter  
2. member.logo (field_7795) ✅ Fonctionnel
3. Avatar par défaut ✅ Fonctionnel
```

#### **Colonnes Inversées Type/Status**
```typescript
// Mapping corrigé (à vérifier) :
field_7791 → type (Team, Membre, Hôte, Visiteur)
field_7800 → status (Actif, Inactif)
```

---

## 📚 **Documentation Développeur**

### Fichiers de Référence
- **`TODO.md`** : Liste des tâches prioritaires
- **`BREIZHTEAM_ACTIONS.md`** : Historique complet du développement
- **`src/services/breizhteam.ts`** : API Baserow et mapping champs
- **`src/stores/auth.ts`** : Gestion authentification et permissions

### Commandes Utiles
```bash
# Build development
npm run build

# Linting
npm run lint

# Type checking  
npm run type-check

# Preview production build
npm run preview
```

---

## 👥 **Contribution**

### Workflow Recommandé
1. **Backup** : Toujours sauvegarder avant modifications majeures
2. **Branch** : Créer une branche pour nouvelles fonctionnalités
3. **Test** : Tester en local avant déploiement
4. **Deploy** : Docker compose pour déploiement production
5. **Monitor** : Vérifier logs après déploiement

### Standards Code
- **TypeScript** : Typage strict activé
- **Vue 3** : Composition API préférée  
- **CSS** : Classes Tailwind uniquement
- **Naming** : camelCase pour variables, PascalCase pour composants

---

## 🔮 **Roadmap**

### **Phase 1 - Corrections** (Priorité Haute)
- [x] ✅ Contenu Breizhteam intégré
- [ ] 🔄 Debug interface admin
- [ ] 🔄 Validation mapping champs

### **Phase 2 - Authentification** (Priorité Moyenne)
- [ ] 📋 Google OAuth integration
- [ ] 📋 Système lien magique  
- [ ] 📋 Gestion sessions améliorée

### **Phase 3 - Optimisations** (Priorité Basse)
- [ ] 📋 Performance images
- [ ] 📋 Tests automatisés
- [ ] 📋 Monitoring et analytics

---

## 📞 **Support**

### Ressources
- **Documentation** : Voir fichiers `TODO.md` et `BREIZHTEAM_ACTIONS.md`
- **Logs** : `docker logs brasil-connect-hub`
- **Config** : Fichiers dans `/src/config/`

### Points d'Attention
- ⚠️ **Permissions** : Vérifier `authStore.hasPermission()` pour fonctionnalités admin
- ⚠️ **Images** : Plusieurs champs disponibles mais logique à optimiser  
- ⚠️ **Baserow** : API rate limiting possible sur gros volumes

---

*Dernière mise à jour : 21 juillet 2025*  
*Version : 1.0.0 - BreizhTeam Edition*  
*Développement : Claude AI Assistant*

**⎈ Kenavo ha betek an distro ! ♖**