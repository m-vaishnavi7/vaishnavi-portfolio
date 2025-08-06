
const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  category:    { type: String, required: true },
  skills: [{
    name:     { type: String, required: true },   // e.g. "Java"
    iconKey:  { type: String, required: true }    // e.g. "DiJava"
  }],
});

module.exports = mongoose.model('Skill', SkillSchema);
