# API Backend Blog - TAF1 INF222 EC1 
API REST pour gérer un blog simple, développée avec Node.js, Express et SQLite.

##  Installation

1. Clone le projet :
git clone 
cd blog-api
2. Installe les dépendances :
npm install
3. Lance le serveur :
npm run dev
##  Documentation

La documentation Swagger est disponible sur :
http://localhost:3000/api-docs
## Endpoints

### Articles

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/articles | Créer un article |
| GET | /api/articles | Lister tous les articles |
| GET | /api/articles/:id | Lire un article |
| PUT | /api/articles/:id | Modifier un article |
| DELETE | /api/articles/:id | Supprimer un article |
| GET | /api/articles/search?query=texte | Rechercher un article |

### Filtres disponibles sur GET /api/articles

| Paramètre | Exemple |
|-----------|---------|
| categorie | /api/articles?categorie=Technologie |
| auteur | /api/articles?auteur=Alice |
| date | /api/articles?date=2026-03-22 |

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
##  Technologies utilisées

- Node.js
- Express
- SQLite (better-sqlite3)
- Swagger UI

## Structure du projet
blog-api/
├── src/
│   ├── controllers/
│   │   └── articleController.js
│   ├── models/
│   │   └── article.js
│   ├── routes/
│   │   └── articleRoutes.js
│   └── database.js
├── app.js
├── blog.db
└── README.md
##  Codes HTTP utilisés

| Code | Signification |
|------|--------------|
| 200 | Succès |
| 201 | Création réussie |
| 400 | Mauvaise requête |
| 404 | Ressource non trouvée |
| 500 | Erreur serveur |