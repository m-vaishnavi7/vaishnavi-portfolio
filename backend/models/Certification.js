const mongoose = require('mongoose');

const certificationSchema = new mongoose.Schema({
  title: String,
  issuer: String,
  issueDate: String,
  credentialLink: String
});

module.exports = mongoose.model('Certification', certificationSchema);

