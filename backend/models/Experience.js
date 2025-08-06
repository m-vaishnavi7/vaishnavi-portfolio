const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  company: String,
  location: String,
  position: String,
  duration: String,
  description: [String],
  techStack: [String],
});

module.exports = mongoose.model('Experience', experienceSchema);
