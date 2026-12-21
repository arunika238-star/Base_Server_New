const { dbRun, dbGet, dbAll } = require('../middlewares_helpers/sqlite3_helpers');

/**
 * Mengambil seluruh daftar layanan laundry.
 */
const findAllLayanan = async () => {
  return await dbAll('SELECT * FROM layanan ORDER BY id ASC');
};

/**
 * Mengambil satu layanan berdasarkan ID.
 */
const findLayananById = async (id) => {
  if (!Number.isInteger(id)) return undefined;
  return await dbGet('SELECT * FROM layanan WHERE id = ?', [id]);
};

/**
 * Menambahkan layanan laundry baru.
 */
const createLayanan = async ({ nama, deskripsi, harga, satuan, perJumlah, estimasiHari }) => {
  const { lastID } = await dbRun(
    `INSERT INTO layanan (nama, deskripsi, harga, satuan, perJumlah, estimasiHari)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [nama, deskripsi, harga, satuan, perJumlah, estimasiHari]
  );
  return await findLayananById(lastID);
};

/**
 * Memperbarui layanan laundry berdasarkan ID.
 */
const updateLayanan = async (id, { nama, deskripsi, harga, satuan, perJumlah, estimasiHari }) => {
  await dbRun(
    `UPDATE layanan
     SET nama = ?, deskripsi = ?, harga = ?, satuan = ?, perJumlah = ?, estimasiHari = ?
     WHERE id = ?`,
    [nama, deskripsi, harga, satuan, perJumlah, estimasiHari, id]
  );
  return await findLayananById(id);
};

/**
 * Menghapus layanan berdasarkan ID.
 */
const deleteLayanan = async (id) => {
  const { changes } = await dbRun('DELETE FROM layanan WHERE id = ?', [id]);
  return changes > 0;
};

/**
 * Mengecek apakah layanan sudah digunakan pada tabel pesanan.
 */
const isLayananUsed = async (id) => {
  const row = await dbGet(
    'SELECT COUNT(*) AS n FROM pesanan WHERE layananId = ?',
    [id]
  );
  return row.n > 0;
};

module.exports = {
  findAllLayanan,
  findLayananById,
  createLayanan,
  updateLayanan,
  deleteLayanan,
  isLayananUsed,
};
