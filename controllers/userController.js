const asyncHandler = require('../middleware/asyncHandler');
const User = require('../models/User');

// @desc    Créer un utilisateur
// @route   POST /api/users
// @access  Public
const createUser = asyncHandler(async (req, res) => {
  const { username, email } = req.body;

  // Vérifier si l'utilisateur existe déjà
  const userExists = await User.findOne({ 
    $or: [{ email }, { username }] 
  });

  if (userExists) {
    res.status(400);
    throw new Error('Un utilisateur avec cet email ou nom d\'utilisateur existe déjà');
  }

  const user = await User.create({
    username,
    email
  });

  res.status(201).json({
    success: true,
    data: user
  });
});

// @desc    Récupérer tous les utilisateurs
// @route   GET /api/users
// @access  Public
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-__v');

  res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
});

// @desc    Récupérer un utilisateur
// @route   GET /api/users/:id
// @access  Public
const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('Utilisateur non trouvé');
  }

  res.status(200).json({
    success: true,
    data: user
  });
});

module.exports = {
  createUser,
  getUsers,
  getUser
};