# Guide de déploiement sur Vercel

## Prérequis

- Un compte Vercel (https://vercel.com)
- Le projet pushé sur un repository Git (GitHub, GitLab, ou Bitbucket)

## Étapes de déploiement

### 1. Préparer les variables d'environnement

Avant de déployer, assurez-vous d'avoir configuré vos variables d'environnement :

```bash
VITE_API_URL=https://api.paps-edacy.shop
```

### 2. Déployer via l'interface Vercel

1. Connectez-vous à [Vercel](https://vercel.com)
2. Cliquez sur "Add New Project"
3. Importez votre repository Git
4. Configurez le projet :
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

5. Ajoutez les variables d'environnement :
   - Allez dans "Environment Variables"
   - Ajoutez `VITE_API_URL` avec la valeur `https://api.paps-edacy.shop`

6. Cliquez sur "Deploy"

### 3. Déployer via Vercel CLI (Alternative)

```bash
# Installer Vercel CLI
npm install -g vercel

# Se connecter à Vercel
vercel login

# Déployer en production
vercel --prod
```

Lors du déploiement, la CLI vous demandera de configurer les variables d'environnement.

## Configuration post-déploiement

### Variables d'environnement

Ajoutez les variables d'environnement dans le dashboard Vercel :
1. Allez dans Settings > Environment Variables
2. Ajoutez `VITE_API_URL`
3. Sélectionnez les environnements (Production, Preview, Development)

### Domaine personnalisé (Optionnel)

1. Allez dans Settings > Domains
2. Ajoutez votre domaine personnalisé
3. Configurez les DNS selon les instructions de Vercel

## Redéploiement

Vercel redéploie automatiquement votre application à chaque push sur la branche principale (main/master).

Pour forcer un redéploiement :
```bash
vercel --prod
```

## Vérifications avant le déploiement

- [ ] Le fichier `.env` est dans `.gitignore`
- [ ] Les variables d'environnement sont documentées dans `.env.example`
- [ ] Le build fonctionne localement : `npm run build`
- [ ] L'aperçu fonctionne localement : `npm run preview`

## Dépannage

### Le build échoue

Vérifiez les logs de build dans le dashboard Vercel et assurez-vous que :
- Toutes les dépendances sont dans `package.json`
- Les types TypeScript sont corrects : `npm run build` en local

### Les variables d'environnement ne sont pas prises en compte

Les variables Vite doivent :
- Commencer par `VITE_`
- Être définies dans le dashboard Vercel
- Être redéployées après modification

### L'application ne route pas correctement

Le fichier `vercel.json` contient la configuration de rewrites pour gérer le routing côté client avec React Router.

## Ressources

- [Documentation Vercel](https://vercel.com/docs)
- [Déploiement Vite sur Vercel](https://vercel.com/docs/frameworks/vite)
- [Variables d'environnement Vercel](https://vercel.com/docs/concepts/projects/environment-variables)
