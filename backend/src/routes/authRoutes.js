const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { wajibLogin, wajibLoginPelanggan } = require('../middlewares_helpers/auth');

router.post('/login', authController.login);
router.post('/register', authController.register);
router.get('/me', wajibLogin, authController.me);
router.put('/profile', wajibLogin, authController.updateProfile);

router.post('/pelanggan/login', authController.loginPelanggan);
router.post('/pelanggan/register', authController.registerPelanggan);
router.get('/pelanggan/me', wajibLoginPelanggan, authController.mePelanggan);
router.put('/pelanggan/profile', wajibLoginPelanggan, authController.updateProfilePelanggan);
router.post('/pelanggan/pesanan', wajibLoginPelanggan, authController.createPesananPelanggan);
router.delete('/pelanggan/pesanan/:id', wajibLoginPelanggan, authController.cancelPesananPelanggan);

module.exports = router;
