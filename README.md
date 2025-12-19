# 🧩 DummyJSON Angular App

Application Angular front-end complète qui consomme l'API DummyJSON pour afficher des utilisateurs, leurs posts et les commentaires associés.

## 🎯 Aperçu

Cette application Angular permet de naviguer à travers des utilisateurs, consulter leurs posts et lire les commentaires associés. Elle démontre l'utilisation des concepts Angular modernes avec une architecture propre et maintenable.

## ✨ Fonctionnalités

### 🏠 Page d'accueil
- ✅ Liste de tous les utilisateurs
- ✅ Affichage des informations de base (nom, email, photo)
- ✅ Navigation vers le profil détaillé de chaque utilisateur

### 👤 Page de détails utilisateur
- ✅ Affichage complet des informations utilisateur
- ✅ Liste des posts publiés par l'utilisateur
- ✅ Navigation vers les détails de chaque post

### 📝 Page globale des posts
- ✅ Liste de tous les posts disponibles
- ✅ Affichage de l'auteur pour chaque post
- ✅ Navigation vers le profil de l'auteur ou vers le post

### 📄 Page de détails d'un post
- ✅ Contenu complet du post
- ✅ Informations sur l'auteur
- ✅ Liste des commentaires avec le nom des auteurs
- ✅ Statistiques (vues, réactions)
- ✅ Tags associés au post

## 🛠️ Technologies utilisées

- **Angular 17+** - Framework principal
- **TypeScript** - Langage de programmation
- **RxJS** - Gestion des flux asynchrones
- **Angular Router** - Navigation entre les pages
- **HttpClient** - Consommation de l'API REST
- **CSS3** - Stylisation

### Principes appliqués

- **Separation of Concerns** : séparation claire entre modèles, services et composants
- **Single Responsibility** : chaque service a une responsabilité unique
- **DRY (Don't Repeat Yourself)** : réutilisation maximale du code
- **Standalone Components** : utilisation des composants standalone d'Angular 17+

## 📦 Installation

### Prérequis

- Node.js (version 18 ou supérieure)
- npm
- Angular CLI

### Étapes d'installation

1. **Cloner le repository**
```bash
git clone https://github.com/votre-username/dummyjson-angular-app.git
cd dummyjson-angular-app
```

2. **Installer les dépendances**
```bash
npm install
```

## 🚀 Lancement

### Mode développement

```bash
ng serve
```

L'application sera accessible sur `http://localhost:4200`

### Mode développement avec ouverture automatique

```bash
ng serve --open
```

## 🌐 API utilisée

Ce projet utilise l'API **DummyJSON** qui fournit des données factices pour le développement.

**Base URL** : `https://dummyjson.com`

## 👨‍💻 Auteur : Maelle

## 🙏 Remerciements

- [DummyJSON](https://dummyjson.com) pour l'API gratuite
- [Angular](https://angular.io) pour le framework
- La communauté Angular pour les ressources et la documentation
