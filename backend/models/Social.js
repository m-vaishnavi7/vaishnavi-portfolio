const mongoose = require('mongoose');

const socialSchema = new mongoose.Schema({
  firstname: String,
  lastname: String,
  github: String,
  linkedin: String,
  resume: String
});

module.exports = mongoose.model('Social', socialSchema);