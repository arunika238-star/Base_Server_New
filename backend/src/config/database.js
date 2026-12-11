const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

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

/**
 * Mengaktifkan foreign key constraint dan menjalankan skrip init.sql
 * untuk memastikan seluruh tabel dan data awal tersedia.
 */
const initializeDatabase = () =>
  new Promise((resolve, reject) => {
    db.exec(`PRAGMA foreign_keys = ON;\n${initSQL}`, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });

module.exports = { db, initializeDatabase };
