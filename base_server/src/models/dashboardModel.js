const { dbGet, dbAll } = require('../middlewares_helpers/sqlite3_helpers');
const pesananModel = require('./pesananModel');

/**
 * Mengambil ringkasan statistik untuk halaman Dashboard dan Laporan.
 */
const getRingkasan = async () => {
  const statistikPesanan = await dbGet(`
    SELECT
      COUNT(*) AS totalPesanan,
      COALESCE(SUM(CASE WHEN statusBayar = 'lunas' THEN totalHarga ELSE 0 END), 0) AS totalPendapatan,
      COALESCE(SUM(CASE WHEN statusBayar = 'belum' THEN totalHarga ELSE 0 END), 0) AS totalBelumBayar,
      COALESCE(SUM(CASE WHEN statusBayar = 'lunas' THEN 1 ELSE 0 END), 0) AS transaksiLunas,
      COALESCE(SUM(CASE WHEN statusCucian <> 'selesai' THEN 1 ELSE 0 END), 0) AS perluDiproses,
      COALESCE(SUM(CASE WHEN statusCucian = 'selesai' THEN 1 ELSE 0 END), 0) AS pesananSelesai
    FROM pesanan
  `);

  const statistikPelanggan = await dbGet(
    'SELECT COUNT(*) AS totalPelanggan FROM pelanggan'
  );
  const statistikLayanan = await dbGet(
    'SELECT COUNT(*) AS totalLayanan FROM layanan'
  );

  // Agregasi pendapatan per bulan (format YYYY-MM) dari transaksi yang sudah lunas
  const pendapatanBulanan = await dbAll(`
    SELECT substr(tanggalMasuk, 1, 7) AS bulan,
           COALESCE(SUM(totalHarga), 0) AS total
    FROM pesanan
    WHERE statusBayar = 'lunas'
    GROUP BY substr(tanggalMasuk, 1, 7)
    ORDER BY bulan ASC
  `);

  const semuaPesanan = await pesananModel.findAllPesanan();

  return {
    totalPesanan: statistikPesanan.totalPesanan,
    totalPelanggan: statistikPelanggan.totalPelanggan,
    totalLayanan: statistikLayanan.totalLayanan,
    totalPendapatan: statistikPesanan.totalPendapatan,
    totalBelumBayar: statistikPesanan.totalBelumBayar,
    transaksiLunas: statistikPesanan.transaksiLunas,
    perluDiproses: statistikPesanan.perluDiproses,
    pesananSelesai: statistikPesanan.pesananSelesai,
    pendapatanBulanan,
    pesananTerbaru: semuaPesanan.slice(0, 5),
  };
};

module.exports = { getRingkasan };
