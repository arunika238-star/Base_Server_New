const path = require('path');
const sqlite3 = require('sqlite3');
const bcrypt = require('bcryptjs');

const db = new sqlite3.Database(path.join(__dirname, '../../database.sqlite'));
db.configure('busyTimeout', 5000);

async function seed() {
  const passwordHash = await bcrypt.hash('rahasia123', 10);

  db.run(
    `INSERT OR IGNORE INTO pelanggan (nama, telepon, alamat, passwordHash)
     VALUES (?, ?, ?, ?)`,
    ['Pelanggan Demo', '089933334444', 'Jl. Contoh No. 2', passwordHash],
    function (err) {
      if (err) console.error('Seed gagal:', err.message);
      else if (this.changes === 0) console.log('Data sudah ada, tidak ditambah');
      else console.log('Seed berhasil');
      db.close();
    }
  );
}

seed();