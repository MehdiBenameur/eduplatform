const asyncHandler = require('../middleware/asyncHandler');
const Review = require('../models/Review');
const Course = require('../models/Course');
const User = require('../models/User');

// @desc    Créer une critique pour un cours
// @route   POST /api/courses/:courseId/reviews
// @access  Public
const addReview = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const { rating, comment, userId } = req.body;

  // Vérifier si le cours existe
  const course = await Course.findById(courseId);
  if (!course) {
    res.status(404);
    throw new Error('Cours non trouvé');
  }

  // Vérifier si l'utilisateur existe
  const user = await User.findById(userId);
  if (!user) {
    res.status(404);
    throw new Error('Utilisateur non trouvé');
  }

  // Vérifier si l'utilisateur est inscrit au cours
  if (!course.students.includes(userId)) {
    res.status(400);
    throw new Error('Vous devez être inscrit au cours pour ajouter une critique');
  }

  const review = await Review.create({
    rating,
    comment,
    course: courseId,
    user: userId
  });

  // Populer les données pour la réponse
  await review.populate('user', 'username');
  await review.populate('course', 'title');

  res.status(201).json({
    success: true,
    data: review
  });
});

// @desc    Récupérer toutes les critiques d'un cours
// @route   GET /api/courses/:courseId/reviews
// @access  Public
const getCourseReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ course: req.params.courseId })
    .populate('user', 'username')
    .populate('course', 'title')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: reviews.length,
    data: reviews
  });
});

module.exports = {
  addReview,
  getCourseReviews
};