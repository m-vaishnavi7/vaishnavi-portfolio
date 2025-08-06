const express = require('express');
const router = express.Router();
const { getSocials } = require('../controllers/socialController');

router.get('/', getSocials);

module.exports = router;
