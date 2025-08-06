const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  techStack: [{
    name:     { type: String, required: true },   // e.g. "Java"
    iconKey:  { type: String, required: true }    // e.g. "DiJava"
  }],
  githubLink: String,
  liveLink: String
});

module.exports = mongoose.model('Project', projectSchema);