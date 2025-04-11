
# Breizhteam Connections 

Une plateforme web complète pour le réseau d'entrepreneurs Breizhteam Connections basé en Bretagne.

![Breizhteam Connections Logo](/public/lovable-uploads/5ffb30aa-68c4-4666-8b0f-877e67093d32.png)

## Fonctionnalités

- Gestion complète des membres et adhésions
- Profils détaillés et annuaire des membres
- Gestion des événements avec inscriptions
- Base de données des lieux de rencontre
- Espace membre sécurisé avec tableau de bord
- Paiement des cotisations via Stripe
- Système de messagerie interne
- Interface d'administration

## Prérequis

- Un compte [Supabase](https://supabase.com)
- [Docker](https://www.docker.com/products/docker-desktop/) et Docker Compose (pour le déploiement conteneurisé)
- Node.js v16+ et npm (pour le développement local)

## Installation et déploiement

### 1. Cloner le dépôt

```bash
git clone https://github.com/votre-organisation/breizhteam-connect-hub.git
cd breizhteam-connect-hub
```

### 2. Configuration des variables d'environnement

Créez un fichier `.env` à la racine du projet avec les variables suivantes:

```env
SUPABASE_URL=votre_url_supabase
SUPABASE_ANON_KEY=votre_clé_anon_supabase
```

Pour obtenir ces informations:
1. Connectez-vous à votre [Supabase Dashboard](https://app.supabase.io/)
2. Sélectionnez votre projet
3. Allez dans Settings > API
4. Copiez l'URL et la clé anon

### 3. Déploiement avec Docker (recommandé pour la production)

```bash
# Construire et démarrer les conteneurs
docker-compose up -d

# Vérifier que tout fonctionne
docker-compose logs
```

L'application sera accessible à l'adresse [http://localhost](http://localhost).

### 4. Développement local (sans Docker)

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

L'application sera accessible à l'adresse [http://localhost:8080](http://localhost:8080).

## Structure de la base de données Supabase

Assurez-vous que les tables suivantes sont présentes dans votre base de données Supabase:

### Tables principales
- `profiles` - Informations des utilisateurs
- `venues` - Lieux de rencontre
- `events` - Événements
- `event_registrations` - Inscriptions aux événements
- `messages` - Système de messagerie

### Configuration Supabase Auth

Activez l'authentification par email dans votre projet Supabase:
1. Allez dans Authentication > Settings
2. Activez Email auth
3. Configurez les redirections pour les emails de confirmation

## Déploiement sur VPS Hostinger

Pour déployer sur un VPS Hostinger:

1. Connectez-vous à votre VPS via SSH
2. Installez Docker et Docker Compose
3. Clonez le dépôt
4. Configurez les variables d'environnement
5. Lancez l'application avec Docker Compose

```bash
# Sur votre VPS Hostinger
apt-get update
apt-get install -y docker.io docker-compose git

git clone https://github.com/votre-organisation/breizhteam-connect-hub.git
cd breizhteam-connect-hub

# Créez votre fichier .env avec les variables Supabase
touch .env
echo "SUPABASE_URL=votre_url_supabase" >> .env
echo "SUPABASE_ANON_KEY=votre_clé_anon_supabase" >> .env

# Démarrez l'application
docker-compose up -d
```

## Maintenance et mise à jour

Pour mettre à jour l'application:

```bash
# Arrêter les conteneurs
docker-compose down

# Tirer les dernières modifications
git pull

# Reconstruire et redémarrer les conteneurs
docker-compose up -d --build
```

## Support

Pour toute question ou assistance, veuillez contacter l'équipe de développement à support@breizhteam.fr.

---

Développé avec ❤️ pour Breizhteam Connections
