const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');

/**
 * @swagger
 * /api/articles:
 *   post:
 *     summary: Crée un nouvel article
 *     tags: [Articles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [titre, contenu, auteur]
 *             properties:
 *               titre:
 *                 type: string
 *               contenu:
 *                 type: string
 *               auteur:
 *                 type: string
 *               categorie:
 *                 type: string
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Article créé avec succès
 *   get:
 *     summary: Récupère tous les articles
 *     tags: [Articles]
 *     parameters:
 *       - name: categorie
 *         in: query
 *         type: string
 *       - name: auteur
 *         in: query
 *         type: string
 *       - name: date
 *         in: query
 *         type: string
 *     responses:
 *       200:
 *         description: Liste de tous les articles
 * /api/articles/search:
 *   get:
 *     summary: Recherche des articles
 *     tags: [Articles]
 *     responses:
 *       200:
 *         description: Résultats de la recherche
 * /api/articles/{id}:
 *   get:
 *     summary: Récupère un article par ID
 *     tags: [Articles]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         type: string
 *     responses:
 *       200:
 *         description: Article trouvé
 *       404:
 *         description: Article non trouvé
 *   put:
 *     summary: Met à jour un article
 *     tags: [Articles]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [titre, contenu]
 *             properties:
 *               titre:
 *                 type: string
 *               contenu:
 *                 type: string
 *               categorie:
 *                 type: string
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Article mis à jour
 *   delete:
 *     summary: Supprime un article
 *     tags: [Articles]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         type: string
 *     responses:
 *       200:
 *         description: Article supprimé
 */

// Recherche (doit être AVANT /:id pour éviter les conflits)
router.get('/search', articleController.search);

// CRUD de base
router.post('/',     articleController.create);
router.get('/',      articleController.findAll);
router.get('/:id',   articleController.findById);
router.put('/:id',   articleController.update);
router.delete('/:id',articleController.delete);

module.exports = router;