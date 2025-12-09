const express = require('express');
const {
  getUserCourses
} = require('../controllers/courseController');

const router = express.Router();

// Route pour récupérer les cours d'un utilisateur
router.route('/:userId/courses')
  .get(getUserCourses);

module.exports = router;