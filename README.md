# API Backend Blog - TAF1 INF222 EC1 
Projet academique TAF-1 INF222 de developpement d'une API REST Backend dans le cadre de l'apprentissage du Developpement Web.
## Description
API REST pour gérer un blog simple ayant des fonctionnalités CRUD permettant la gestion dse articles avec documentation. chaque article contient un titre, du contenu, son auteur, sa categorie, des tags.

## Technologie utilisée

- **Node.js** : Environnement d'exécution JavaScript côté serveur
- **Express.js** (v5.2.1) : Framework web pour créer l'API REST
- **SQLite3** (better-sqlite3 v12.8.0) : Base de données SQL légère pour stocker les articles
- **Swagger/OpenAPI** (swagger-jsdoc v6.2.8) : Génération de la documentation API
- **Swagger UI Express** (v5.0.1) : Interface interactive pour tester l'API
- **Nodemon** (v3.1.14) : Outil de développement pour rechargement automatique du serveur

## Installation

1. Clone le projet :
```bash
git clone https://github.com/Danielle2814/Blog_API_Backend.git
cd blog_api
```

2. Installe les dépendances :
```bash
npm install
```

3. Lance le serveur en mode développement :
```bash
npm run dev
```

Le serveur démarre sur `http://localhost:3000`

##  Documentation

La documentation Swagger est disponible sur :
http://localhost:3000/api-docs

## Endpoints

### Articles

| Méthode | Endpoint | Description | Code HTTP |
|---------|----------|-------------|-----------|
| GET | `/api/articles` | Lister tous les articles (avec filtres optionnels) | 200 |
| POST | `/api/articles` | Créer un nouvel article | 201 |
| GET | `/api/articles/:id` | Récupérer un article par son ID | 200 / 404 |
| PUT | `/api/articles/:id` | Modifier un article existant | 200 / 404 |
| DELETE | `/api/articles/:id` | Supprimer un article | 200 / 404 |
| GET | `/api/articles/search` | Rechercher des articles | 200 |

### Paramètres de requête pour GET /api/articles

| Paramètre | Type | Description | Exemple |
|-----------|------|-------------|---------|
| `categorie` | string | Filtrer par catégorie | `?categorie=Technologie` |
| `auteur` | string | Filtrer par auteur | `?auteur=Alice` |
| `date` | string | Filtrer par date (YYYY-MM-DD) | `?date=2026-03-22` |

##  Exemples d'utilisation

### Créer un article
POST /api/articles
Content-Type: application/json
{
"titre": "Mon article",
"contenu": "Contenu de l'article",
"auteur": "Alice",
"categorie": "Technologie",
"tags": "node, express"
}
### Réponse
{
"message": "Article créé avec succès",
"article": {
"id": 1,
"titre": "Mon article",
"auteur": "Alice",
"date": "2026-03-22 07:00:00",
"categorie": "Technologie",
"tags": "node, express"
}
}

## Structure du projet

```
blog-api/
├── src/
│   ├── controllers/
│   │   └── articleController.js        # Logique métier : gère create, read, update, delete, search
│   ├── models/
│   │   └── article.js                   # Modèle de données : définit la structure et les méthodes d'accès à la BD
│   ├── routes/
│   │   └── articleRoutes.js             # Routes HTTP : définit les endpoints et documentation Swagger
│   └── database.js                      # Initialisation SQlite : configure la connexion à la base de données
├── app.js                               # Point d'entrée : configure Express, Swagger et démarre le serveur
├── package.json                         # Dépendances : liste les packages Node.js requis et les scripts
├── blog.db                              # Base de données SQLite : stocke les articles
└── README.md                            # Documentation du projet
```

### Description des fichiers clés

- **app.js** : Fichier principal qui initialise Express, configure Swagger/OpenAPI et démarre le serveur sur le port 3000
- **src/routes/articleRoutes.js** : Définit tous les endpoints REST (/get, /post, /put, /delete) avec documentation Swagger JSDoc
- **src/controllers/articleController.js** : Contient la logique applicative pour traiter les demandes des clients
- **src/models/article.js** : Représente la structure des articles et les opérations de base de données (CRUD)
- **src/database.js** : Gère la connexion et l'initialisation de la base de données SQLite

##  Codes HTTP utilisés

| Code | Signification |
|------|--------------|
| 200 | Succès |
| 201 | Création réussie |
| 400 | Mauvaise requête |
| 404 | Ressource non trouvée |
| 500 | Erreur serveur |

## Auteur

**Ngono Danielle Stéphanie Estelle** - Etudiante Université de Yaoundé 1

## Licence

Ce projet est sous licence **ISC**.

## Note importante

Ce projet est un **projet académique** réalisé dans le cadre du cours **INF222 EC1: Developpement Web** pour l'apprentissage du développement web avec Node.js et Express.js. Il est utilisé à des fins éducatives dans le cadre d'un travail académique universitaire.