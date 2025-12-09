const express = require('express');
const {
  createProfile,
  getProfile,
  updateProfile
} = require('../controllers/profileController');

const router = express.Router();

// Routes pour les profils (relation 1-to-1 avec User)
router.route('/:userId/profile')
  .post(createProfile)
  .get(getProfile)
  .put(updateProfile);

module.exports = router;