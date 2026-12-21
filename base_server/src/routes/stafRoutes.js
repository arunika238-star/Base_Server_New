const express = require('express');
const router = express.Router();
const stafController = require('../controllers/stafController');
const { wajibLogin, wajibOwner } = require('../middlewares_helpers/auth');

// Pengelolaan staf hanya dapat diakses oleh owner yang sudah login
router.use(wajibLogin, wajibOwner);

router.get('/', stafController.getAllStaf);
router.post('/', stafController.createStaf);
router.put('/:id', stafController.updateStaf);
router.delete('/:id', stafController.deleteStaf);

module.exports = router;
