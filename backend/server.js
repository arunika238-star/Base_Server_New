require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initializeDatabase } = require('./src/config/database');

// Import seluruh route domain Laundry Ceria
const authRoutes = require('./src/routes/authRoutes');
const pelangganRoutes = require('./src/routes/pelangganRoutes');
const layananRoutes = require('./src/routes/layananRoutes');
const cucianRoutes = require('./src/routes/cucianRoutes');
const stafRoutes = require('./src/routes/stafRoutes');
const dashboardRoutes = require('./src/routes/dashboardRoutes');
const lacakRoutes = require('./src/routes/lacakRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

/* Middleware global (CORS terbuka untuk semua platform: Web & Mobile) */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* Root endpoint sebagai health-check dan daftar API */
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Laundry Ceria API (Node.js + SQLite) berjalan',
    endpoints: {
      auth: '/api/auth (POST /login, POST /register, GET /me, PUT /profile)',
      pelanggan: '/api/pelanggan (GET, POST, PUT /:id, DELETE /:id)',
      layanan: '/api/layanan (GET, POST, PUT /:id, DELETE /:id)',
      pesanan: '/api/pesanan & /api/cucian (GET, POST, PUT /:id, PATCH /:id/status, DELETE /:id)',
      staf: '/api/staf (GET, POST, PUT /:id, DELETE /:id)',
      dashboard: '/api/dashboard (GET /)',
      lacak: '/api/lacak/:nota (GET)',
    },
  });
});

/* Registrasi seluruh route API */
app.use('/api/auth', authRoutes);
app.use('/api/pelanggan', pelangganRoutes);
app.use('/api/layanan', layananRoutes);
app.use('/api/cucian', cucianRoutes);
app.use('/api/pesanan', cucianRoutes); // Alias yang lebih sesuai dengan domain Pesanan
app.use('/api/staf', stafRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/lacak', lacakRoutes);

/* Handler 404 untuk endpoint yang tidak terdaftar */
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint tidak ditemukan' });
});

/* Inisialisasi SQLite lalu jalankan server HTTP */
(async () => {
  try {
    await initializeDatabase();
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Server Laundry Ceria aktif di http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Gagal menginisialisasi server:', error);
    process.exit(1);
  }
})();
