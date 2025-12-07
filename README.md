# Food Battle

![Gif exemple de mon application](/images/demo.gif)

Application de vote pour des duels culinaires - Choisissez votre plat préféré et découvrez les résultats en temps réel !

## Stack

- **Frontend** : HTML / CSS / JS vanilla
- **Backend** : Express.js (Node.js)
- **Base de données** : PostgreSQL (Supabase)
- **Déploiement** : Vercel (serverless)

## Objectif

Le but de ce projet est de maîtriser les bases du web avec le backend et le frontend de la manière la plus simple et proche de la réalité possible (sans framework).

## Installation locale

1. Cloner le projet
```bash
git clone <votre-repo>
cd food-battle
```

2. Installer les dépendances
```bash
npm install
```

3. Configurer les variables d'environnement
- Copier `.env.example` vers `.env`
- Remplir les informations de connexion à votre base de données Supabase

4. Lancer en développement
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

## Déploiement sur Vercel

### Prérequis
- Un compte Vercel
- Une base de données PostgreSQL (Supabase recommandé)

### Étapes de déploiement

1. **Installer Vercel CLI** (optionnel)
```bash
npm i -g vercel
```

2. **Déployer via Git (recommandé)**
   - Pusher votre code sur GitHub/GitLab/Bitbucket
   - Connecter votre repo sur [vercel.com](https://vercel.com)
   - Vercel détectera automatiquement la configuration

3. **Configurer les variables d'environnement sur Vercel**
   - Aller dans Project Settings > Environment Variables
   - Ajouter la variable `DB_PASSWORD` avec votre mot de passe Supabase
   - Ou ajouter `DATABASE_URL` avec l'URL complète de connexion

4. **Déployer**
   - Vercel déploiera automatiquement à chaque push sur la branche main

### Configuration

Le projet est configuré pour fonctionner sur Vercel avec :
- `vercel.json` : Configuration des rewrites
- `api/index.js` : Point d'entrée serverless
- Connection pooling optimisée pour serverless (max: 1 connexion)

### Variables d'environnement requises

```
DB_PASSWORD=votre_mot_de_passe_supabase
```

Ou alternativement :
```
DATABASE_URL=postgresql://user:password@host:port/database
```
