const pelangganModel = require('../models/pelangganModel');
const { success, fail } = require('../middlewares_helpers/response');

/**
 * Validasi input pelanggan dari request body.
 * Mengembalikan { error } jika tidak valid, atau { input } jika lolos.
 */
const bacaInput = (body) => {
  const b = body ?? {};
  const nama = typeof b.nama === 'string' ? b.nama.trim() : '';
  const telepon = typeof b.telepon === 'string' ? b.telepon.replace(/[^\d+]/g, '').trim() : '';
  const alamat = typeof b.alamat === 'string' ? b.alamat.trim() : '';

  if (!nama || !alamat) {
    return { error: 'Nama dan alamat wajib diisi' };
  }
  if (telepon.length < 8) {
    return { error: 'Nomor telepon minimal 8 digit angka' };
  }

  return { input: { nama, telepon, alamat } };
};

/* GET /api/pelanggan */
const getAllPelanggan = async (req, res) => {
  try {
    const data = await pelangganModel.findAllPelanggan();
    success(res, 200, 'Berhasil mengambil semua pelanggan', data);
  } catch (error) {
    console.error('[getAllPelanggan]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

/* GET /api/pelanggan/:id */
const getPelangganById = async (req, res) => {
  try {
    const data = await pelangganModel.findPelangganById(Number(req.params.id));
    if (!data) return fail(res, 404, 'Pelanggan tidak ditemukan');
    success(res, 200, 'Berhasil mengambil detail pelanggan', data);
  } catch (error) {
    console.error('[getPelangganById]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

/* POST /api/pelanggan */
const createPelanggan = async (req, res) => {
  try {
    const { error, input } = bacaInput(req.body);
    if (error) return fail(res, 400, error);

    const existing = await pelangganModel.findPelangganByTelepon(input.telepon);
    if (existing) {
      return fail(res, 409, 'Nomor telepon sudah terdaftar');
    }

    const created = await pelangganModel.createPelanggan(input);
    success(res, 201, 'Pelanggan berhasil ditambahkan', created);
  } catch (error) {
    console.error('[createPelanggan]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

/* PUT /api/pelanggan/:id */
const updatePelanggan = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const target = await pelangganModel.findPelangganById(id);
    if (!target) return fail(res, 404, 'Pelanggan tidak ditemukan');

    const { error, input } = bacaInput(req.body);
    if (error) return fail(res, 400, error);

    const pemilikLain = await pelangganModel.findPelangganByTelepon(input.telepon);
    if (pemilikLain && pemilikLain.id !== id) {
      return fail(res, 409, 'Nomor telepon sudah dipakai pelanggan lain');
    }

    const updated = await pelangganModel.updatePelanggan(id, input);
    success(res, 200, 'Pelanggan berhasil diperbarui', updated);
  } catch (error) {
    console.error('[updatePelanggan]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

/* DELETE /api/pelanggan/:id */
const deletePelanggan = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const target = await pelangganModel.findPelangganById(id);
    if (!target) return fail(res, 404, 'Pelanggan tidak ditemukan');

    if (await pelangganModel.isPelangganUsed(id)) {
      return fail(res, 409, 'Pelanggan memiliki riwayat pesanan, tidak bisa dihapus');
    }

    await pelangganModel.deletePelanggan(id);
    success(res, 200, 'Pelanggan berhasil dihapus');
  } catch (error) {
    console.error('[deletePelanggan]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

module.exports = {
  getAllPelanggan,
  getPelangganById,
  createPelanggan,
  updatePelanggan,
  deletePelanggan,
};
