const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Le titre du cours est requis'],
    unique: true,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'La description du cours est requise']
  },
  instructor: {
    type: String,
    required: [true, 'Le nom de l\'instructeur est requis']
  },
  students: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Course', courseSchema);