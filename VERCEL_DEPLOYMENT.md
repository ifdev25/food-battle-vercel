# Déploiement sur Vercel

## 📋 Prérequis

- Compte Vercel (gratuit): https://vercel.com
- Base de données Supabase configurée
- Code pushé sur GitHub/GitLab/Bitbucket

## 🚀 Étapes de déploiement

### 1. Préparer le projet

Toutes les modifications nécessaires ont déjà été faites:

✅ `vercel.json` - Configuration Vercel
✅ `database.js` - Adapté pour serverless (connection pooling optimisé)
✅ `index.js` - Export de l'app Express pour Vercel

### 2. Déployer sur Vercel

#### Option A: Via le Dashboard Vercel (Recommandé)

1. Allez sur https://vercel.com/new
2. Importez votre repository GitHub/GitLab/Bitbucket
3. Vercel détectera automatiquement qu'il s'agit d'un projet Node.js
4. Configurez les variables d'environnement (voir section ci-dessous)
5. Cliquez sur "Deploy"

#### Option B: Via CLI Vercel

```bash
# Installer Vercel CLI
npm install -g vercel

# Se connecter à Vercel
vercel login

# Déployer
vercel
```

### 3. Configurer les variables d'environnement

Dans le dashboard Vercel:

1. Allez dans **Settings** → **Environment Variables**
2. Ajoutez la variable suivante:

| Variable | Valeur | Note |
|----------|--------|------|
| `DB_PASSWORD` | `Poupoune01` | Mot de passe Supabase |

**Note**: Vercel configure automatiquement `NODE_ENV=production`, pas besoin de l'ajouter manuellement.

⚠️ **Important**: Ne commitez JAMAIS le fichier `.env` dans Git!

### 4. Tester le déploiement

Une fois déployé, Vercel vous donnera une URL (ex: `your-app.vercel.app`)

Testez les endpoints:
- `GET /` - Page d'accueil
- `GET /api/challenges/random` - Challenge aléatoire
- `POST /api/challenges/:id/votes` - Voter

## 🔧 Configuration technique

### Connection Pooling Serverless

Le fichier `database.js` est optimisé pour Vercel avec:
- `max: 1` - 1 connexion max par fonction serverless
- `idleTimeoutMillis: 30000` - Timeout de 30 secondes
- `connectionTimeoutMillis: 10000` - Connection timeout de 10 secondes

### Initialisation de la base

- Les tables sont créées automatiquement au premier démarrage
- Les données seed ne sont insérées que si la table est vide
- L'initialisation est effectuée une seule fois par "cold start"

## 🐛 Troubleshooting

### Erreur de connexion à la base

Vérifiez que:
- ✅ La variable `DB_PASSWORD` est bien configurée dans Vercel
- ✅ Votre IP est autorisée dans Supabase (ou désactivez la restriction IP)
- ✅ Les informations de connexion dans `database.js` sont correctes

### Timeout lors des requêtes

- Les fonctions Vercel gratuit ont un timeout de 10 secondes
- Optimisez vos requêtes SQL si nécessaire

### Les fichiers statiques ne se chargent pas

Vérifiez que le dossier `public` est bien dans le repository Git

## 📝 Commandes utiles

```bash
# Déployer en production
vercel --prod

# Voir les logs
vercel logs

# Lister les déploiements
vercel ls

# Ouvrir le dashboard
vercel open
```

## 🔄 Redéploiement automatique

Une fois configuré, chaque push sur la branche `main` déclenchera automatiquement un nouveau déploiement sur Vercel.

## 🌐 Domaine personnalisé

Pour ajouter un domaine personnalisé:
1. Allez dans **Settings** → **Domains**
2. Ajoutez votre domaine
3. Configurez les DNS selon les instructions Vercel
