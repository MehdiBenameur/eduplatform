const asyncHandler = require('../middleware/asyncHandler');
const Course = require('../models/Course');
const User = require('../models/User');
const Review = require('../models/Review');

// === CRUD DE BASE ===

// @desc    Créer un cours
// @route   POST /api/courses
// @access  Public
const createCourse = asyncHandler(async (req, res) => {
  const { title, description, instructor } = req.body;

  const course = await Course.create({
    title,
    description,
    instructor
  });

  res.status(201).json({
    success: true,
    data: course
  });
});

// @desc    Récupérer tous les cours
// @route   GET /api/courses
// @access  Public
const getCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find({}).select('-__v');

  res.status(200).json({
    success: true,
    count: courses.length,
    data: courses
  });
});

// @desc    Récupérer un cours
// @route   GET /api/courses/:id
// @access  Public
const getCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    res.status(404);
    throw new Error('Cours non trouvé');
  }

  res.status(200).json({
    success: true,
    data: course
  });
});

// === RELATIONS MANY-TO-MANY (INSCRIPTIONS) ===

// @desc    Inscrire un utilisateur à un cours
// @route   POST /api/courses/:courseId/enroll
// @access  Public
const enrollUserInCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const { userId } = req.body;

  const course = await Course.findById(courseId);
  const user = await User.findById(userId);

  if (!course || !user) {
    res.status(404);
    throw new Error('Cours ou utilisateur non trouvé');
  }

  // Vérifier si déjà inscrit
  if (course.students.includes(userId)) {
    res.status(400);
    throw new Error('Utilisateur déjà inscrit à ce cours');
  }

  // Ajouter l'utilisateur au cours
  course.students.push(userId);
  await course.save();

  // Ajouter le cours à l'utilisateur
  user.courses.push(courseId);
  await user.save();

  res.status(200).json({
    success: true,
    message: 'Inscription réussie',
    data: {
      course: course.title,
      student: user.username
    }
  });
});

// @desc    Récupérer les étudiants d'un cours
// @route   GET /api/courses/:courseId/students
// @access  Public
const getCourseStudents = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.courseId)
    .populate('students', 'username email');

  if (!course) {
    res.status(404);
    throw new Error('Cours non trouvé');
  }

  res.status(200).json({
    success: true,
    count: course.students.length,
    data: course.students
  });
});

// @desc    Récupérer les cours d'un utilisateur
// @route   GET /api/users/:userId/courses
// @access  Public
const getUserCourses = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId)
    .populate('courses', 'title description instructor');

  if (!user) {
    res.status(404);
    throw new Error('Utilisateur non trouvé');
  }

  res.status(200).json({
    success: true,
    count: user.courses.length,
    data: user.courses
  });
});

module.exports = {
  createCourse,
  getCourses,
  getCourse,
  enrollUserInCourse,
  getCourseStudents,
  getUserCourses
};