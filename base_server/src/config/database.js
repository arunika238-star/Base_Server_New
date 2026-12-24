const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

// Lokasi file database SQLite dan skrip inisialisasi tabel
const dbPath = path.resolve(__dirname, '../../database.sqlite');
const initSQL = fs.readFileSync(
  path.join(__dirname, '../sql_scripts/init.sql'),
  'utf8'
);

// Membuka koneksi ke database SQLite (file otomatis dibuat jika belum ada)
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Gagal konek SQLite:', err.message);
    process.exit(1);
  }
  console.log('✅ Terhubung ke SQLite:', dbPath);
});

const runAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });

const allAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });

const getAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });

/**
 * Mengaktifkan foreign key constraint, menjalankan skrip init.sql,
 * dan memastikan kolom passwordHash tersedia pada tabel pelanggan.
 */
const initializeDatabase = async () => {
  await new Promise((resolve, reject) => {
    db.exec(`PRAGMA foreign_keys = ON;\n${initSQL}`, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });

  // Migrasi aman untuk database lama yang belum memiliki kolom passwordHash di tabel pelanggan
  const cols = await allAsync('PRAGMA table_info(pelanggan)');
  if (!cols.some((c) => c.name === 'passwordHash')) {
    await runAsync('ALTER TABLE pelanggan ADD COLUMN passwordHash TEXT');
  }

  // Migrasi aman untuk kolom Pick Up & Delivery serta catatan pada tabel pesanan
  const pesananCols = await allAsync('PRAGMA table_info(pesanan)');
  const ensurePesananCol = async (name, definition) => {
    if (!pesananCols.some((c) => c.name === name)) {
      await runAsync(`ALTER TABLE pesanan ADD COLUMN ${name} ${definition}`);
    }
  };
  await ensurePesananCol('metodeLayanan', "TEXT NOT NULL DEFAULT 'antar_sendiri'");
  await ensurePesananCol('alamatAntar', "TEXT NOT NULL DEFAULT ''");
  await ensurePesananCol('jadwalJemput', "TEXT NOT NULL DEFAULT ''");
  await ensurePesananCol('biayaAntar', 'INTEGER NOT NULL DEFAULT 0');
  await ensurePesananCol('catatan', "TEXT NOT NULL DEFAULT ''");
  await ensurePesananCol('waktuBayar', "TEXT NOT NULL DEFAULT 'bayar_outlet'");

  // Berikan password demo pada akun pelanggan bawaan (Budi Santoso) jika belum punya password
  const demoCustomer = await getAsync(
    "SELECT id, passwordHash FROM pelanggan WHERE telepon = '081234567890'"
  );
  if (demoCustomer && !demoCustomer.passwordHash) {
    const hash = await bcrypt.hash('pelanggan123', 10);
    await runAsync('UPDATE pelanggan SET passwordHash = ? WHERE id = ?', [
      hash,
      demoCustomer.id,
    ]);
  }
};

module.exports = { db, initializeDatabase };
