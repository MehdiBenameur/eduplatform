const express = require('express');
const {
  createCourse,
  getCourses,
  getCourse,
  enrollUserInCourse,
  getCourseStudents
} = require('../controllers/courseController');

const {
  addReview,
  getCourseReviews
} = require('../controllers/reviewController');

const router = express.Router();

// Routes pour les cours
router.route('/')
  .post(createCourse)
  .get(getCourses);

router.route('/:id')
  .get(getCourse);

// Routes pour les inscriptions (Many-to-Many)
router.route('/:courseId/enroll')
  .post(enrollUserInCourse);

router.route('/:courseId/students')
  .get(getCourseStudents);

// Routes pour les critiques (One-to-Many)
router.route('/:courseId/reviews')
  .post(addReview)
  .get(getCourseReviews);

module.exports = router;