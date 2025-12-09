const asyncHandler = require('../middleware/asyncHandler');
const Profile = require('../models/Profile');
const User = require('../models/User');

// @desc    Créer un profil pour un utilisateur
// @route   POST /api/users/:userId/profile
// @access  Public
const createProfile = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const { bio, website } = req.body;

  // Vérifier si l'utilisateur existe
  const user = await User.findById(userId);
  if (!user) {
    res.status(404);
    throw new Error('Utilisateur non trouvé');
  }

  // Vérifier si un profil existe déjà
  const existingProfile = await Profile.findOne({ user: userId });
  if (existingProfile) {
    res.status(400);
    throw new Error('Un profil existe déjà pour cet utilisateur');
  }

  const profile = await Profile.create({
    user: userId,
    bio,
    website
  });

  res.status(201).json({
    success: true,
    data: profile
  });
});

// @desc    Récupérer le profil d'un utilisateur
// @route   GET /api/users/:userId/profile
// @access  Public
const getProfile = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne({ user: req.params.userId })
    .populate('user', 'username email');

  if (!profile) {
    res.status(404);
    throw new Error('Profil non trouvé');
  }

  res.status(200).json({
    success: true,
    data: profile
  });
});

// @desc    Mettre à jour le profil d'un utilisateur
// @route   PUT /api/users/:userId/profile
// @access  Public
const updateProfile = asyncHandler(async (req, res) => {
  const { bio, website } = req.body;

  let profile = await Profile.findOne({ user: req.params.userId });

  if (!profile) {
    res.status(404);
    throw new Error('Profil non trouvé');
  }

  profile = await Profile.findOneAndUpdate(
    { user: req.params.userId },
    { bio, website },
    { new: true, runValidators: true }
  ).populate('user', 'username email');

  res.status(200).json({
    success: true,
    data: profile
  });
});

module.exports = {
  createProfile,
  getProfile,
  updateProfile
};