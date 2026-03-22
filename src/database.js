const Database = require('better-sqlite3');
const path = require('path');

// Connexion à la base de données (créée automatiquement si elle n'existe pas)
const db = new Database(path.join(__dirname, '../blog.db'));

// Création de la table articles
db.exec(`
  CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titre TEXT NOT NULL,
    contenu TEXT NOT NULL,
    auteur TEXT NOT NULL,
    date TEXT DEFAULT (datetime('now')),
    categorie TEXT,
    tags TEXT
  )
`);

console.log(' Base de données connectée et table créée');

module.exports = db;