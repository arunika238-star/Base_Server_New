const jwt = require('jsonwebtoken');
const stafModel = require('../models/stafModel');
const pelangganModel = require('../models/pelangganModel');
const { fail } = require('./response');

const SECRET = process.env.JWT_SECRET ?? 'dev-secret-ganti-saat-deploy';

const buatToken = (staf) =>
  jwt.sign({ id: staf.id, tipe: 'staf' }, SECRET, { expiresIn: '8h' });

const buatTokenPelanggan = (pelanggan) =>
  jwt.sign({ id: pelanggan.id, tipe: 'pelanggan' }, SECRET, { expiresIn: '24h' });

const tanpaPassword = ({ passwordHash, ...sisanya }) => sisanya;

const wajibLogin = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return fail(res, 401, 'Silakan login terlebih dahulu');
  }

  let payload;
  try {
    payload = jwt.verify(header.slice(7), SECRET);
  } catch {
    return fail(res, 401, 'Sesi tidak valid atau sudah berakhir');
  }

  if (payload.tipe && payload.tipe !== 'staf') {
    return fail(res, 401, 'Token bukan untuk akun staf');
  }

  try {
    const user = await stafModel.findStafById(payload.id);
    if (!user || !user.aktif) {
      return fail(res, 401, 'Akun tidak aktif atau tidak ditemukan');
    }
    res.locals.user = user;
    next();
  } catch (error) {
    console.error('[wajibLogin]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

const wajibLoginPelanggan = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return fail(res, 401, 'Silakan login sebagai pelanggan terlebih dahulu');
  }

  let payload;
  try {
    payload = jwt.verify(header.slice(7), SECRET);
  } catch {
    return fail(res, 401, 'Sesi pelanggan tidak valid atau sudah berakhir');
  }

  if (payload.tipe !== 'pelanggan') {
    return fail(res, 401, 'Sesi tidak valid untuk portal pelanggan');
  }

  try {
    const pelanggan = await pelangganModel.findPelangganById(payload.id);
    if (!pelanggan) {
      return fail(res, 401, 'Akun pelanggan tidak ditemukan');
    }
    res.locals.pelanggan = pelanggan;
    next();
  } catch (error) {
    console.error('[wajibLoginPelanggan]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

const wajibOwner = (req, res, next) => {
  if (res.locals.user.role !== 'owner') {
    return fail(res, 403, 'Hanya owner yang boleh melakukan ini');
  }
  next();
};

module.exports = {
  buatToken,
  buatTokenPelanggan,
  tanpaPassword,
  wajibLogin,
  wajibLoginPelanggan,
  wajibOwner,
};