const Article = require('../models/article');

const articleController = {

  // POST /api/articles
  create: (req, res) => {
    const { titre, contenu, auteur, categorie, tags } = req.body;

    // Validation
    if (!titre || !contenu || !auteur) {
      return res.status(400).json({
        message: 'Les champs titre, contenu et auteur sont obligatoires'
      });
    }

    const article = Article.create({ titre, contenu, auteur, categorie, tags });
    res.status(201).json({
      message: 'Article créé avec succès',
      article
    });
  },

  // GET /api/articles
  findAll: (req, res) => {
    const { categorie, auteur, date } = req.query;
    const articles = Article.findAll({ categorie, auteur, date });
    res.status(200).json({ articles });
  },

  // GET /api/articles/:id
  findById: (req, res) => {
    const article = Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }

    res.status(200).json({ article });
  },

  // PUT /api/articles/:id
  update: (req, res) => {
    const { titre, contenu, categorie, tags } = req.body;

    if (!titre || !contenu) {
      return res.status(400).json({
        message: 'Les champs titre et contenu sont obligatoires'
      });
    }

    const existing = Article.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }

    const article = Article.update(req.params.id, { titre, contenu, categorie, tags });
    res.status(200).json({
      message: 'Article modifié avec succès',
      article
    });
  },

  // DELETE /api/articles/:id
  delete: (req, res) => {
    const existing = Article.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }

    Article.delete(req.params.id);
    res.status(200).json({ message: 'Article supprimé avec succès' });
  },

  // GET /api/articles/search?query=texte
  search: (req, res) => {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ message: 'Le paramètre query est requis' });
    }

    const articles = Article.search(query);
    res.status(200).json({ articles });
  }

};

module.exports = articleController;