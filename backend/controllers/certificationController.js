const Certification = require('../models/Certification');

const getCertifications = async (req, res) => {
  try {
    const data = await Certification.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getCertifications };
