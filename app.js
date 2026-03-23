const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const articleRoutes = require('./src/routes/articleRoutes');

const app = express();
const PORT = 3000;

// Middleware pour lire le JSON
app.use(express.json());

// Configuration Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Taf1 EC1 INF222',
      version: '1.0.0',
      description: 'API REST pour gérer un blog simple',
    },
    servers: [{ url: `http://localhost:${PORT}` }],
  },
  apis: ['./src/routes/articleRoutes.js'],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Routes
app.use('/api/articles', articleRoutes);

// Route de base
app.get('/', (req, res) => {
  res.json({
    message: ' Blog API est en marche !',
    documentation: `http://localhost:${PORT}/api-docs`
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(` Serveur démarré sur http://localhost:${PORT}`);
  console.log(` Documentation : http://localhost:${PORT}/api-docs`);
});