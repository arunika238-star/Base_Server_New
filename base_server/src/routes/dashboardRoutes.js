const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { wajibLogin } = require('../middlewares_helpers/auth');

router.get('/', wajibLogin, dashboardController.getRingkasan);

module.exports = router;
