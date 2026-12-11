const express = require('express');
const router = express.Router();
const cucianController = require('../controllers/cucianController');
const { wajibLogin } = require('../middlewares_helpers/auth');

// Semua endpoint pesanan/cucian membutuhkan login
router.use(wajibLogin);

// '/kasir' harus berada di atas '/:id' agar tidak dianggap parameter :id
router.get('/', cucianController.getAllCucian);
router.get('/kasir', cucianController.getKasir);
router.post('/', cucianController.createCucian);
router.put('/:id', cucianController.updateCucian);
router.patch('/:id/status', cucianController.updateStatusCucian);
router.delete('/:id', cucianController.deleteCucian);

module.exports = router;
