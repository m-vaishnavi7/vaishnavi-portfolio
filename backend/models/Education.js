const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema({
  institution: String,
  location: String,
  degree: String,
  duration: String,
  description: String
});

module.exports = mongoose.model('Education', educationSchema);
