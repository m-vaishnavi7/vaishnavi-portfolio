const Education = require('../models/Education');

const getEducation = async (req, res) => {
  try {
    const data = await Education.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getEducation };
