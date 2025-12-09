const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Charger les variables d'environnement
dotenv.config();

// Connexion à la base de données
connectDB();

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/users', require('./routes/profileRoutes'));
app.use('/api/users', require('./routes/userCourseRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));

// Route de base
app.get('/', (req, res) => {
  res.json({ 
    message: 'API EduPlatform is running!',
    endpoints: {
      users: {
        'POST /api/users': 'Créer un utilisateur',
        'GET /api/users': 'Récupérer tous les utilisateurs',
        'GET /api/users/:id': 'Récupérer un utilisateur',
        'POST /api/users/:userId/profile': 'Créer un profil',
        'GET /api/users/:userId/profile': 'Récupérer un profil',
        'PUT /api/users/:userId/profile': 'Mettre à jour un profil',
        'GET /api/users/:userId/courses': 'Récupérer les cours d\'un utilisateur'
      },
      courses: {
        'POST /api/courses': 'Créer un cours',
        'GET /api/courses': 'Récupérer tous les cours',
        'GET /api/courses/:id': 'Récupérer un cours',
        'POST /api/courses/:courseId/enroll': 'Inscrire un utilisateur',
        'GET /api/courses/:courseId/students': 'Récupérer les étudiants d\'un cours',
        'POST /api/courses/:courseId/reviews': 'Ajouter une critique',
        'GET /api/courses/:courseId/reviews': 'Récupérer les critiques d\'un cours'
      }
    }
  });
});

// Middleware de gestion des erreurs
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
});

// Gestion des routes non trouvées
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route non trouvée: ${req.originalUrl}`
  });
});

// Démarrage du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});