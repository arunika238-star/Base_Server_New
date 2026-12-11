const express = require('express');
const router = express.Router();
const pelangganController = require('../controllers/pelangganController');
const { wajibLogin } = require('../middlewares_helpers/auth');

// Semua endpoint pelanggan membutuhkan autentikasi staf/owner
router.use(wajibLogin);

router.get('/', pelangganController.getAllPelanggan);
router.get('/:id', pelangganController.getPelangganById);
router.post('/', pelangganController.createPelanggan);
router.put('/:id', pelangganController.updatePelanggan);
router.delete('/:id', pelangganController.deletePelanggan);

module.exports = router;
