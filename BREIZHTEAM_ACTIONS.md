# Breizhteam Connections - Cahier des Actions

## 📋 État Actuel du Projet

### Structure Frontend (Vue.js + TypeScript)
- **Framework**: Vue 3 avec TypeScript
- **Routing**: Vue Router configuré
- **State Management**: Pinia (stores/auth.ts, stores/app.ts)
- **UI**: Tailwind CSS + Headless UI
- **Icons**: Heroicons

### Fonctionnalités Existantes

#### 🔐 Authentification
- [x] Page de connexion (`/login`)
- [x] Page d'inscription (`/register`)  
- [x] Mot de passe oublié (`/forgot-password`)
- [x] Store d'authentification avec vérification des rôles

#### 📊 Pages Principales
- [x] Accueil (`/`) - Landing page avec hero section
- [x] Dashboard (`/dashboard`) - Tableau de bord utilisateur
- [x] Profil (`/profile`) - Gestion du profil utilisateur

#### 👥 Gestion Communauté
- [x] Membres (`/members`) - Liste des membres
- [x] Événements (`/events`) - Gestion des événements
- [x] Détail événement (`/events/:id`)
- [x] Messages (`/messages`) - Système de messagerie
- [x] Lieux (`/venues`) - Gestion des lieux/espaces

#### 🛠 Administration
- [x] Panel admin (`/admin`) - Interface d'administration
- [x] Gestion des événements (admin)
- [x] Gestion des membres (admin) 
- [x] Gestion des lieux (admin)

#### 🔧 Services/API
- [x] Service Baserow (`services/baserow.ts`)
- [x] Service Breizhteam (`services/breizhteam.ts`)
- [x] Système de permissions (`utils/permissions.ts`)

## ✅ Actions Récemment Effectuées

### 🎨 Intégration Charte Graphique Baserow - COMPLÉTÉE
- [x] **Table analysée** : ID 805 confirmé avec structure complète
- [x] **Données récupérées** : Couleur principale #f39200, secondaire #000000, logo PNG
- [x] **Service étendu** : `baserowService` avec méthodes charte graphique
  - `getCharteGraphique()` - table 805
  - `getColorsFromCharte()` - extraction couleurs avec mapping FR->EN
  - `getLogoFromCharte()` - URL logo depuis field_7896
  - `getCompleteCharte()` - méthode complète
- [x] **Composable créé** : `useCharteGraphique.ts` avec gestion réactive
- [x] **Navigation mise à jour** : Logo dynamique + couleur orange appliquée
- [x] **Build & Deploy** : Container Docker rebuilded et redéployé

### 📱 Page Applications (/apps) - CRÉÉE
- [x] Création du composant `Apps.vue` dans `src/views/`
- [x] Design avec grille d'applications
- [x] Applications mockées avec statuts (Disponible, Bêta, Bientôt)
- [x] Système de catégories et filtres
- [x] Icônes Heroicons pour chaque app
- [x] Actions: Ouvrir app, demander accès, bientôt disponible
- [x] Ajout de la route `/apps` dans le router

#### Applications Listées
1. **Analytics Pro** - Analyse des performances (Disponible)
2. **CRM Connect** - Gestion contacts clients (Disponible)
3. **Event Manager** - Gestion événements (Disponible)
4. **Team Chat** - Communication temps réel (Bêta)
5. **Documents Hub** - Collaboration documents (Bientôt)
6. **Admin Panel** - Interface administration (Disponible)
7. **Security Center** - Gestion sécurité (Bêta)
8. **Global Connect** - Partenaires internationaux (Disponible)
9. **Finance Tracker** - Suivi finances (Bientôt)

### 🔐 Système CRUD avec Permissions - COMPLÉTÉ ✅
- [x] **Interface admin unifiée** dans `/admin` (suppression des doublons)
- [x] **Pages publiques simplifiées** : `/members` et `/venues` avec uniquement "Voir profil/détails"
- [x] **CRUD Membres complet** dans l'interface admin :
  - ✅ Modal générique réutilisable avec validation
  - ✅ Formulaire MemberForm avec tous les champs (nom, email, entreprise, permissions)
  - ✅ MemberManagement avec statistiques et tableau de gestion
  - ✅ API CRUD complète : `createParticipant`, `updateParticipant`, `deleteParticipant`
  - ✅ Gestion permissions selon rôle utilisateur
  - ✅ Interface responsive avec Tailwind CSS
  - ✅ **Bugs corrigés** : Bouton "Voir profil" + mapping champs type/status inversés

### 🎨 Intégration Contenu Breizhteam Original - COMPLÉTÉE ✅
- [x] **Page d'accueil mise à jour** avec contenu authentique Breizhteam
  - ✅ Titre : "Bienvenue sur BreizhTeam Connections"
  - ✅ Slogan : "Là où le réseautage prend une nouvelle dimension"
  - ✅ Description avec esprit breton authentique
  - ✅ Trois sections principales avec icônes originales (⎈♖♥)
- [x] **Page "Les Navigateurs d'Affaires"** (`/navigateurs-affaires`)
  - ✅ Design inspiré style Breizhteam avec icône ⎈
  - ✅ Philosophie : "Là où les idées rencontrent l'opportunité"
  - ✅ Affichage membres avec filtres avancés et profils détaillés
- [x] **Page "Les Phares du Networking"** (`/phares-networking`)
  - ✅ Design avec icône ♖ et concept "Havres de Connexions"
  - ✅ Trois rôles clés des Phares expliqués
  - ✅ Affichage lieux partenaires avec cartes et contact
- [x] **Navigation mise à jour** avec noms et icônes authentiques
  - ✅ "⎈ Les Navigateurs d'Affaires", "♖ Les Phares du Networking", "♥ Prochains RDV"

## 🚧 TODO LIST - Actions Prioritaires à Effectuer

### 🔴 **URGENT - Corrections Admin Interface**
- [ ] **Corriger boutons admin membres non fonctionnels**
  - Problème : boutons édition/suppression dans l'interface admin ne marchent pas
  - Localisation : `/admin` → section Gestion des Membres
  - Action : Débugger les handlers de clicks et événements

- [ ] **Vérifier inversion colonnes type/statut**
  - Problème rapporté : colonnes type et statut semblent encore inversées
  - Vérifier mapping field_7791 (type) et field_7800 (status)
  - Tester mise à jour membres avec nouveaux champs

### 🟡 **AMÉLIORATIONS Images/Profils Membres**
- [ ] **Utiliser colonne 'photo' pour images de profil**
  - Actuellement : seul 'logo' est utilisé
  - Disponible : champs 'photo' et 'profil_img' dans Baserow
  - Action : Prioriser 'photo' > 'profil_img' > 'logo' pour affichage cohérent

- [ ] **Améliorer gestion images membres**
  - Hiérarchie d'affichage : photo → profil_img → logo → avatar par défaut
  - Mise à jour formulaires pour upload/sélection d'images
  - Optimisation affichage responsive des photos de profil

### 🟠 **AUTHENTIFICATION Améliorée**
- [ ] **Ajouter connexion Google OAuth**
  - Intégrer Google OAuth 2.0 dans pages login/register
  - Configurer stratégie d'authentification hybride
  - Interface utilisateur avec bouton "Se connecter avec Google"

- [ ] **Implémenter système "Lien Magique"**
  - Utiliser colonne 'lien_magik' de Baserow pour authentification sans mot de passe
  - Générer liens uniques temporaires pour membres/hôtes
  - Envoi automatique par email pour connexion sécurisée
  - Interface de gestion des liens magiques dans admin

### 🟢 **FONCTIONNALITÉS Additionnelles**
- [ ] **Créer page "Les Escales de Brocéliande"** (Événements)
  - Page dédiée aux événements avec contenu Breizhteam authentique
  - Integration avec système d'événements existant
  - Design cohérent avec autres pages (icône ♥)

- [ ] **Améliorer système de permissions**
  - Granularité plus fine des permissions par type d'utilisateur
  - Interface admin pour gestion des rôles et permissions
  - Audit trail des actions administratives

### 🔵 **TECHNIQUE & PERFORMANCE**
- [ ] **Optimisation images et performance**
  - Lazy loading des images de profil/logos
  - Compression et redimensionnement automatique
  - CDN pour assets statiques

- [ ] **Tests et validation**
  - Tests unitaires pour composants critiques
  - Tests d'intégration pour CRUD operations
  - Validation côté client et serveur renforcée

### 📋 **DOCUMENTATION & MAINTENANCE**
- [ ] **Documentation technique complète**
  - Guide développeur pour architecture
  - Documentation API Baserow
  - Guide déploiement et maintenance

---

### ⚠️ **NOTES IMPORTANTES POUR CONTINUITÉ**

#### 🔧 Problèmes Techniques Identifiés
1. **Mapping Baserow** : field_7791=type, field_7800=status (correction effectuée mais à re-vérifier)
2. **Admin Buttons** : Events handlers potentiellement cassés dans interface admin
3. **Images** : Plusieurs champs disponibles mais logique d'affichage à optimiser

#### 🎯 Priorités par Importance
1. **CRITIQUE** : Corriger boutons admin (bloque usage administrateur)
2. **HAUTE** : Système lien magique (sécurité et UX)
3. **MOYENNE** : Google OAuth (confort utilisateur)
4. **BASSE** : Optimisations performance

#### 🚀 Commandes de Déploiement
```bash
# Rebuild et deploy
docker-compose down
docker-compose up -d --build

# Vérifier logs
docker logs brasil-connect-hub
```

#### 📁 Fichiers Clés à Modifier
- `/src/services/breizhteam.ts` - Mapping champs Baserow
- `/src/components/admin/MemberManagement.vue` - Interface admin membres
- `/src/views/auth/` - Pages authentification
- `/src/stores/auth.ts` - Store authentification

## 📝 Notes de Développement

### Structure Docker
- Projet dans container Docker sur VPS
- Configuration nginx.conf présente
- docker-compose.yml configuré

### Choix Techniques
- Vue 3 Composition API
- TypeScript pour le type safety
- Tailwind pour le styling
- Stores Pinia pour la gestion d'état
- Router avec guards d'authentification

---

*Dernière mise à jour: 21 juillet 2025*
*Projet: Breizhteam Connections - Brasil Connect Hub*
*Status: Contenu Breizhteam intégré ✅ | Admin à debugger 🔄 | Auth à améliorer 📋*