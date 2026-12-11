const bcrypt = require('bcryptjs');
const stafModel = require('../models/stafModel');
const { buatToken, tanpaPassword } = require('../middlewares_helpers/auth');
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

module.exports = { login, register, me, updateProfile };
