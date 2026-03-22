const db = require('../database');

const Article = {

  // Créer un article
  create: (data) => {
    const stmt = db.prepare(`
      INSERT INTO articles (titre, contenu, auteur, categorie, tags)
      VALUES (@titre, @contenu, @auteur, @categorie, @tags)
    `);
    const result = stmt.run(data);
    return db.prepare('SELECT * FROM articles WHERE id = ?').get(result.lastInsertRowid);
  },

  // Récupérer tous les articles (avec filtres optionnels)
  findAll: ({ categorie, auteur, date } = {}) => {
    let query = 'SELECT * FROM articles WHERE 1=1';
    const params = [];

    if (categorie) { query += ' AND categorie = ?'; params.push(categorie); }
    if (auteur)    { query += ' AND auteur = ?';    params.push(auteur); }
    if (date)      { query += ' AND date LIKE ?';   params.push(`${date}%`); }

    return db.prepare(query).all(...params);
  },

  // Récupérer un article par ID
  findById: (id) => {
    return db.prepare('SELECT * FROM articles WHERE id = ?').get(id);
  },

  // Modifier un article
  update: (id, data) => {
    const stmt = db.prepare(`
      UPDATE articles
      SET titre = @titre, contenu = @contenu, categorie = @categorie, tags = @tags
      WHERE id = @id
    `);
    stmt.run({ ...data, id });
    return db.prepare('SELECT * FROM articles WHERE id = ?').get(id);
  },

  // Supprimer un article
  delete: (id) => {
    return db.prepare('DELETE FROM articles WHERE id = ?').run(id);
  },

  // Rechercher par mot-clé
  search: (query) => {
    return db.prepare(`
      SELECT * FROM articles
      WHERE titre LIKE ? OR contenu LIKE ?
    `).all(`%${query}%`, `%${query}%`);
  }

};

module.exports = Article;