const bcrypt = require('bcryptjs');
const stafModel = require('../models/stafModel');
const pelangganModel = require('../models/pelangganModel');
const layananModel = require('../models/layananModel');
const pesananModel = require('../models/pesananModel');
const {
  buatToken,
  buatTokenPelanggan,
  tanpaPassword,
} = require('../middlewares_helpers/auth');
const { success, fail } = require('../middlewares_helpers/response');

/* POST /api/auth/login — Autentikasi staf/owner menggunakan username & password */
const login = async (req, res) => {
  try {
    const { username, password } = req.body ?? {};
    const user = await stafModel.findStafByUsername(
      String(username ?? '').trim().toLowerCase()
    );
    const cocok = user
      ? await bcrypt.compare(String(password ?? ''), user.passwordHash)
      : false;

    if (!user || !cocok) return fail(res, 401, 'Username atau password salah');
    if (!user.aktif) return fail(res, 403, 'Akun ini dinonaktifkan');

    success(res, 200, 'Login berhasil', {
      token: buatToken(user),
      staf: tanpaPassword(user),
    });
  } catch (error) {
    console.error('[login]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

/* POST /api/auth/register — Mendaftarkan akun baru ke tabel staf */
const register = async (req, res) => {
  try {
    const { nama, username, password } = req.body ?? {};
    const namaTrim = String(nama ?? '').trim();
    const userTrim = String(username ?? '').trim().toLowerCase();
    const passStr = String(password ?? '');

    if (!namaTrim || userTrim.length < 3 || passStr.length < 6) {
      return fail(
        res,
        400,
        'Nama wajib diisi, username minimal 3 karakter, dan password minimal 6 karakter'
      );
    }

    if (await stafModel.findStafByUsername(userTrim)) {
      return fail(res, 409, 'Username sudah dipakai');
    }

    const baru = await stafModel.createStaf({
      nama: namaTrim,
      username: userTrim,
      passwordHash: await bcrypt.hash(passStr, 10),
      role: 'owner',
      aktif: true,
    });

    success(res, 201, 'Registrasi berhasil', {
      token: buatToken(baru),
      staf: tanpaPassword(baru),
    });
  } catch (error) {
    console.error('[register]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

/* GET /api/auth/me — Mengambil profil akun yang sedang login */
const me = (req, res) => {
  success(res, 200, 'Berhasil mengambil data akun', tanpaPassword(res.locals.user));
};

/* PUT /api/auth/profile — Memperbarui nama atau password akun yang sedang login */
const updateProfile = async (req, res) => {
  try {
    const user = res.locals.user;
    const { nama, password } = req.body ?? {};
    const namaTrim = String(nama ?? '').trim();

    if (!namaTrim) {
      return fail(res, 400, 'Nama wajib diisi');
    }
    if (password && String(password).length < 6) {
      return fail(res, 400, 'Password baru minimal 6 karakter');
    }

    const updated = await stafModel.updateStaf(user.id, {
      nama: namaTrim,
      username: user.username,
      passwordHash: password
        ? await bcrypt.hash(String(password), 10)
        : user.passwordHash,
      role: user.role,
      aktif: user.aktif,
    });

    success(res, 200, 'Profil berhasil diperbarui', tanpaPassword(updated));
  } catch (error) {
    console.error('[updateProfile]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

/* POST /api/auth/pelanggan/login — Autentikasi pelanggan menggunakan nomor telepon & password */
const loginPelanggan = async (req, res) => {
  try {
    const { telepon, password } = req.body ?? {};
    const telBersih = String(telepon ?? '').replace(/[^\d+]/g, '').trim();
    const passStr = String(password ?? '');

    if (telBersih.length < 8 || !passStr) {
      return fail(res, 400, 'Nomor telepon dan kata sandi wajib diisi');
    }

    const pelanggan = await pelangganModel.findPelangganByTelepon(telBersih);
    if (!pelanggan) {
      return fail(res, 401, 'Nomor telepon atau kata sandi salah');
    }
    if (!pelanggan.passwordHash) {
      return fail(
        res,
        403,
        'Akun Anda belum memiliki kata sandi. Silakan daftar atau aktivasi akun terlebih dahulu.'
      );
    }

    const cocok = await bcrypt.compare(passStr, pelanggan.passwordHash);
    if (!cocok) {
      return fail(res, 401, 'Nomor telepon atau kata sandi salah');
    }

    const detail = await pelangganModel.findPelangganById(pelanggan.id);
    success(res, 200, 'Login pelanggan berhasil', {
      token: buatTokenPelanggan(pelanggan),
      pelanggan: detail ?? tanpaPassword(pelanggan),
    });
  } catch (error) {
    console.error('[loginPelanggan]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

/* POST /api/auth/pelanggan/register — Registrasi atau aktivasi akun pelanggan */
const registerPelanggan = async (req, res) => {
  try {
    const { nama, telepon, alamat, password } = req.body ?? {};
    const namaTrim = String(nama ?? '').trim();
    const telBersih = String(telepon ?? '').replace(/[^\d+]/g, '').trim();
    const alamatTrim = String(alamat ?? '').trim();
    const passStr = String(password ?? '');

    if (!namaTrim || !alamatTrim) {
      return fail(res, 400, 'Nama dan alamat wajib diisi');
    }
    if (telBersih.length < 8) {
      return fail(res, 400, 'Nomor telepon minimal 8 digit angka');
    }
    if (passStr.length < 6) {
      return fail(res, 400, 'Kata sandi minimal 6 karakter');
    }

    const existing = await pelangganModel.findPelangganByTelepon(telBersih);
    if (existing && existing.passwordHash) {
      return fail(res, 409, 'Nomor telepon sudah terdaftar, silakan masuk');
    }

    const passwordHash = await bcrypt.hash(passStr, 10);
    const pelanggan = existing
      ? await pelangganModel.activatePelangganAuth(existing.id, {
          nama: namaTrim,
          alamat: alamatTrim,
          passwordHash,
        })
      : await pelangganModel.createPelanggan({
          nama: namaTrim,
          telepon: telBersih,
          alamat: alamatTrim,
          passwordHash,
        });

    success(res, existing ? 200 : 201, 'Akun pelanggan berhasil didaftarkan', {
      token: buatTokenPelanggan(pelanggan),
      pelanggan,
    });
  } catch (error) {
    console.error('[registerPelanggan]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

/* GET /api/auth/pelanggan/me — Mengambil profil dan daftar pesanan pelanggan yang sedang login */
const mePelanggan = async (req, res) => {
  try {
    const pelanggan = res.locals.pelanggan;
    const pesanan = await pesananModel.findPesananByPelangganId(pelanggan.id);
    success(res, 200, 'Berhasil mengambil data portal pelanggan', {
      pelanggan,
      pesanan,
    });
  } catch (error) {
    console.error('[mePelanggan]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

const BIAYA_ANTAR_MAP = {
  antar_sendiri: 0,
  pickup: 5000,
  delivery: 5000,
  pickup_delivery: 8000,
};

const WAKTU_BAYAR_VALID = ['bayar_outlet', 'bayar_kurir'];

/* POST /api/auth/pelanggan/pesanan — Pelanggan membuat pesanan baru (dengan opsi Pick Up & Delivery & Cash Only) */
const createPesananPelanggan = async (req, res) => {
  try {
    const pelanggan = res.locals.pelanggan;
    const {
      layananId,
      jumlah,
      metodeLayanan = 'antar_sendiri',
      alamatAntar,
      jadwalJemput,
      catatan,
      waktuBayar,
    } = req.body ?? {};

    const layanan = await layananModel.findLayananById(Number(layananId));
    if (!layanan) {
      return fail(res, 400, 'Jenis layanan tidak valid');
    }

    const qty = Number(jumlah);
    if (!(qty > 0) || (layanan.satuan === 'pcs' && !Number.isInteger(qty))) {
      return fail(res, 400, 'Jumlah/berat pesanan tidak valid');
    }

    if (!Object.prototype.hasOwnProperty.call(BIAYA_ANTAR_MAP, metodeLayanan)) {
      return fail(res, 400, 'Metode pengantaran/penjemputan tidak valid');
    }

    const alamatFinal =
      metodeLayanan === 'antar_sendiri'
        ? ''
        : String(alamatAntar ?? pelanggan.alamat ?? '').trim();
    if (metodeLayanan !== 'antar_sendiri' && !alamatFinal) {
      return fail(res, 400, 'Alamat wajib diisi untuk layanan Pick Up / Delivery');
    }

    const stafDefault = await stafModel.findDefaultActiveStaf();
    if (!stafDefault) {
      return fail(res, 500, 'Belum ada staf aktif yang dapat memproses pesanan');
    }

    const defaultWaktuBayar =
      metodeLayanan === 'antar_sendiri' ? 'bayar_outlet' : 'bayar_kurir';
    const waktuBayarFinal =
      metodeLayanan === 'antar_sendiri'
        ? 'bayar_outlet'
        : waktuBayar ?? defaultWaktuBayar;
    if (!WAKTU_BAYAR_VALID.includes(waktuBayarFinal)) {
      return fail(res, 400, 'Pilihan waktu bayar tunai tidak valid');
    }

    const biayaAntar = BIAYA_ANTAR_MAP[metodeLayanan];
    const subtotalLayanan = Math.round((layanan.harga * qty) / layanan.perJumlah);
    const totalHarga = subtotalLayanan + biayaAntar;

    const created = await pesananModel.createPesanan({
      pelangganId: pelanggan.id,
      layananId: layanan.id,
      jumlah: qty,
      hargaSatuan: layanan.harga,
      totalHarga,
      statusCucian: 'diterima',
      statusBayar: 'belum',
      tanggalMasuk: new Date().toISOString(),
      stafId: stafDefault.id,
      metodeLayanan,
      alamatAntar: alamatFinal,
      jadwalJemput: String(jadwalJemput ?? '').trim(),
      biayaAntar,
      catatan: String(catatan ?? '').trim(),
      waktuBayar: waktuBayarFinal,
    });

    success(res, 201, 'Pesanan berhasil dibuat', created);
  } catch (error) {
    console.error('[createPesananPelanggan]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

/* DELETE /api/auth/pelanggan/pesanan/:id — Pelanggan membatalkan pesanan yang masih berstatus diterima & belum bayar */
const cancelPesananPelanggan = async (req, res) => {
  try {
    const pelanggan = res.locals.pelanggan;
    const id = Number(req.params.id);
    const target = await pesananModel.findPesananById(id);

    if (!target || target.pelangganId !== pelanggan.id) {
      return fail(res, 404, 'Pesanan tidak ditemukan');
    }
    if (target.statusCucian !== 'diterima' || target.statusBayar !== 'belum') {
      return fail(
        res,
        409,
        'Pesanan yang sudah diproses atau dibayar tidak dapat dibatalkan'
      );
    }

    await pesananModel.deletePesanan(id);
    success(res, 200, 'Pesanan berhasil dibatalkan');
  } catch (error) {
    console.error('[cancelPesananPelanggan]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

/* PUT /api/auth/pelanggan/profile — Pelanggan memperbarui profil, alamat, dan/atau kata sandi */
const updateProfilePelanggan = async (req, res) => {
  try {
    const pelanggan = res.locals.pelanggan;
    const { nama, alamat, password } = req.body ?? {};
    const namaTrim = String(nama ?? '').trim();
    const alamatTrim = String(alamat ?? '').trim();
    const passStr = password ? String(password) : '';

    if (!namaTrim || !alamatTrim) {
      return fail(res, 400, 'Nama dan alamat wajib diisi');
    }
    if (passStr && passStr.length < 6) {
      return fail(res, 400, 'Kata sandi baru minimal 6 karakter');
    }

    const updated = passStr
      ? await pelangganModel.activatePelangganAuth(pelanggan.id, {
          nama: namaTrim,
          alamat: alamatTrim,
          passwordHash: await bcrypt.hash(passStr, 10),
        })
      : await pelangganModel.updatePelanggan(pelanggan.id, {
          nama: namaTrim,
          telepon: pelanggan.telepon,
          alamat: alamatTrim,
        });

    success(res, 200, 'Profil pelanggan berhasil diperbarui', updated);
  } catch (error) {
    console.error('[updateProfilePelanggan]', error);
    fail(res, 500, 'Server Error', error.message);
  }
};

module.exports = {
  login,
  register,
  me,
  updateProfile,
  loginPelanggan,
  registerPelanggan,
  mePelanggan,
  createPesananPelanggan,
  cancelPesananPelanggan,
  updateProfilePelanggan,
};
