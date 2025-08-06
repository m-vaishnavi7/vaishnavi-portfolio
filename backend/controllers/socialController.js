const Social = require('../models/Social');

const getSocials = async (req, res) => {
  try {
    const data = await Social.findOne(); // assuming only one document
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getSocials };
