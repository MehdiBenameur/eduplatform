const express = require('express');
const {
  createUser,
  getUsers,
  getUser
} = require('../controllers/userController');

const router = express.Router();

// Routes pour les utilisateurs
router.route('/')
  .post(createUser)
  .get(getUsers);

router.route('/:id')
  .get(getUser);

module.exports = router;