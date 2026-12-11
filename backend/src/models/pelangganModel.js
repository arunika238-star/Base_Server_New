const { dbRun, dbGet, dbAll } = require('../middlewares_helpers/sqlite3_helpers');

/**
 * Mengambil seluruh pelanggan beserta jumlah pesanan masing-masing.
 */
const findAllPelanggan = async () => {
  return await dbAll(`
    SELECT pl.id, pl.nama, pl.telepon, pl.alamat,
           COUNT(p.id) AS jumlahPesanan
    FROM pelanggan pl
    LEFT JOIN pesanan p ON p.pelangganId = pl.id
    GROUP BY pl.id
    ORDER BY pl.id DESC
  `);
};

/**
 * Mengambil satu pelanggan berdasarkan ID.
 */
const findPelangganById = async (id) => {
  if (!Number.isInteger(id)) return undefined;
  return await dbGet(
    `SELECT pl.id, pl.nama, pl.telepon, pl.alamat,
            COUNT(p.id) AS jumlahPesanan
     FROM pelanggan pl
     LEFT JOIN pesanan p ON p.pelangganId = pl.id
     WHERE pl.id = ?
     GROUP BY pl.id`,
    [id]
  );
};

/**
 * Mencari pelanggan berdasarkan nomor telepon (unik).
 */
const findPelangganByTelepon = async (telepon) => {
  return await dbGet('SELECT * FROM pelanggan WHERE telepon = ?', [telepon]);
};

/**
 * Membuat data pelanggan baru (opsional dengan passwordHash untuk login pelanggan).
 */
const createPelanggan = async ({ nama, telepon, alamat, passwordHash = null }) => {
  const { lastID } = await dbRun(
    'INSERT INTO pelanggan (nama, telepon, alamat, passwordHash) VALUES (?, ?, ?, ?)',
    [nama, telepon, alamat, passwordHash]
  );
  return await findPelangganById(lastID);
};

/**
 * Mengaktifkan / memperbarui password serta data dasar pelanggan yang sudah ada.
 */
const activatePelangganAuth = async (id, { nama, alamat, passwordHash }) => {
  await dbRun(
    'UPDATE pelanggan SET nama = ?, alamat = ?, passwordHash = ? WHERE id = ?',
    [nama, alamat, passwordHash, id]
  );
  return await findPelangganById(id);
};

/**
 * Memperbarui data pelanggan berdasarkan ID.
 */
const updatePelanggan = async (id, { nama, telepon, alamat }) => {
  await dbRun(
    'UPDATE pelanggan SET nama = ?, telepon = ?, alamat = ? WHERE id = ?',
    [nama, telepon, alamat, id]
  );
  return await findPelangganById(id);
};

/**
 * Menghapus pelanggan berdasarkan ID.
 */
const deletePelanggan = async (id) => {
  const { changes } = await dbRun('DELETE FROM pelanggan WHERE id = ?', [id]);
  return changes > 0;
};

/**
 * Mengecek apakah pelanggan sudah memiliki transaksi pesanan.
 */
const isPelangganUsed = async (id) => {
  const row = await dbGet(
    'SELECT COUNT(*) AS n FROM pesanan WHERE pelangganId = ?',
    [id]
  );
  return row.n > 0;
};

/**
 * Mencari pelanggan berdasarkan nomor telepon; jika belum ada maka dibuat baru.
 * Digunakan saat membuat/mengubah pesanan dari kasir.
 */
const findOrCreatePelanggan = async (nama, telepon, alamat) => {
  const existing = await findPelangganByTelepon(telepon);
  if (existing) {
    return existing;
  }
  return await createPelanggan({ nama, telepon, alamat });
};

module.exports = {
  findAllPelanggan,
  findPelangganById,
  findPelangganByTelepon,
  createPelanggan,
  activatePelangganAuth,
  updatePelanggan,
  deletePelanggan,
  isPelangganUsed,
  findOrCreatePelanggan,
};
