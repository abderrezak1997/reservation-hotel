# Hotel AZ - Système de Gestion 🏨

Application moderne de gestion d'hôtel avec interface animée et images de chambres.

## ✨ Fonctionnalités

### 🛏️ Gestion des Chambres
- **Affichage visuel** avec images réelles des chambres (Simple, Double, Suite)
- **Statut en temps réel** : chambres libres (vert) et occupées (rouge)
- **Filtres dynamiques** : toutes, libres, ou occupées
- **Ajouter des chambres** : formulaire complet avec validation
- **Supprimer des chambres** : uniquement les chambres libres

### 📅 Système de Réservation
- Formulaire de réservation complet (nom, téléphone, email)
- Sélection des dates d'arrivée et départ
- Calcul automatique du nombre de nuits
- Calcul du prix total en temps réel

### 💳 Paiement
- Paiement en **Dinars Algériens (DZD)**
- Formulaire de carte bancaire sécurisé
- Confirmation de réservation

### 🎵 Musique d'Ambiance
- **Musique de fond** automatique au chargement
- **Contrôle audio** : bouton play/pause dans le header
- **Volume optimisé** : 30% pour ne pas déranger
- **Boucle continue** : musique en répétition
- **Message de bienvenue** avec animation
- **Icône animée** qui pulse quand la musique joue

### 🎁 Promotions et Offres Spéciales
- **4 offres exclusives** : Weekend, Long Stay, Family, Honeymoon
- **Réductions jusqu'à 35%** sur les réservations
- **Codes promo** : application facile et rapide
- **Badge animé** : notification des offres disponibles
- **Calcul automatique** : prix réduit affiché en temps réel
- **Interface élégante** : cartes colorées avec gradients
- **Validité affichée** : dates d'expiration claires

### 💾 Sauvegarde Automatique des Données
- **Sauvegarde automatique** : toutes les modifications sont enregistrées
- **localStorage** : données stockées localement dans le navigateur
- **Persistance** : les données restent après rechargement de la page
- **Bouton reset** : réinitialisation rapide aux données par défaut
- **Sécurisé** : données stockées uniquement sur votre appareil
- **Rapide** : sauvegarde instantanée sans délai

### ❌ Annulation de Réservation
- **Bouton dédié** : bouton orange-rouge distinctif pour annuler
- **Confirmation** : message de confirmation avec détails du client
- **Libération automatique** : la chambre devient disponible immédiatement
- **Suppression des données** : informations du client effacées
- **Sauvegarde instantanée** : changements enregistrés automatiquement
- **Suivi console** : logs détaillés pour le débogage

### 🎨 Animations & Design
- **Images de chambres** haute qualité (Unsplash)
- **Background animé** avec orbes flottants et formes décoratives
- **🖱️ Interaction avec la souris** : 
  - Effet Parallax sur tous les éléments de fond
  - Dégradé lumineux qui suit le curseur
  - Mouvement fluide des orbes selon la position de la souris
- **Glassmorphism** : effet de verre dépoli sur header et cartes
- **Pattern de fond** avec gradients radiaux subtils
- **Animations fluides** : fade-in, slide-in, float, rotate
- **Effet zoom** sur les images au survol
- **Glow effect** : lueur colorée sur les cartes au survol
- **Boutons animés** avec effet de vague
- **Statistiques interactives** avec hover
- **Design responsive** pour tous les écrans
- **Gradient moderne** bleu-violet-indigo avec éléments flottants

## 🚀 Installation

```bash
npm install
```

## 💻 Démarrage

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## 🛠️ Technologies

- **React 18** - Framework JavaScript
- **Vite** - Build tool ultra-rapide
- **TailwindCSS** - Framework CSS utilitaire
- **Lucide React** - Icônes modernes
- **Unsplash** - Images haute qualité

## 📱 Fonctionnalités Détaillées

### Types de Chambres
- **Simple** : 5,000 DZD/nuit
- **Double** : 8,000 DZD/nuit  
- **Suite** : 15,000 DZD/nuit

### Animations Incluses
- ✅ Fade-in progressif des cartes
- ✅ Slide-in du header
- ✅ Bounce animation sur l'icône
- ✅ Zoom sur les images au survol
- ✅ Pulse sur le bouton "Ajouter"
- ✅ Effet de vague sur les boutons
- ✅ Transitions modales fluides
- ✅ **Float** : éléments flottants en arrière-plan
- ✅ **Rotate** : rotation lente des formes décoratives
- ✅ **Pulse** : pulsation des orbes de couleur
- ✅ **Glassmorphism** : effet de transparence et flou
- ✅ **🖱️ Parallax** : mouvement des éléments selon la souris
- ✅ **Cursor Follower** : dégradé lumineux qui suit le curseur
- ✅ **Glow Effect** : lueur sur les cartes au survol

## 🎯 Utilisation

1. **Voir les chambres** : Parcourez la liste avec images
2. **Filtrer** : Cliquez sur les boutons de filtre
3. **Réserver** : Cliquez sur "Réserver" pour une chambre libre
4. **Ajouter** : Utilisez le bouton bleu pour ajouter des chambres
5. **Supprimer** : Bouton rouge sur les chambres libres
6. **Libérer** : Cliquez sur "Libérer" pour les chambres occupées

## 🌐 Déploiement

### Build de Production

```bash
npm run build
```

### Déploiement sur Netlify (Recommandé)

1. Push le code sur GitHub
2. Connectez-vous sur [Netlify](https://netlify.com)
3. Importez le repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Déployez!

### Déploiement sur Vercel

1. Push le code sur GitHub
2. Connectez-vous sur [Vercel](https://vercel.com)
3. Importez le repository
4. Déployez automatiquement!

### Déploiement sur GitHub Pages

```bash
npm install --save-dev gh-pages
npm run deploy
```

## 📄 License

MIT License - Libre d'utilisation

## 👨‍💻 Auteur

Hotel AZ Management System

---

**Fait avec ❤️ en Algérie 🇩🇿**
