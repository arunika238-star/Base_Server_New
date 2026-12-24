/** Status progres pengerjaan cucian sesuai skema tabel pesanan di SQLite. */
export type StatusCucian =
  | 'diterima'
  | 'dicuci'
  | 'disetrika'
  | 'siap_diambil'
  | 'selesai';

/** Status pembayaran pesanan sesuai skema tabel pesanan di SQLite. */
export type StatusBayar = 'belum' | 'lunas';

/** Satuan perhitungan layanan laundry. */
export type SatuanLayanan = 'kg' | 'pcs';

/** Role akun staf yang terdaftar di sistem. */
export type RoleStaf = 'owner' | 'staf';

/** Mode pengguna aktif di aplikasi mobile. */
export type AppUserRole = 'pelanggan' | 'staf';

/** Metode penjemputan & pengantaran laundry. */
export type MetodeLayanan =
  | 'antar_sendiri'
  | 'pickup'
  | 'delivery'
  | 'pickup_delivery';

/** Waktu pembayaran tunai (Cash Only) pilihan pelanggan. */
export type WaktuBayar = 'bayar_outlet' | 'bayar_kurir';

/** Format respons standar dari server Node.js. */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  error?: string | null;
}

/** Data akun staf/owner (tanpa passwordHash). */
export interface Staf {
  id: number;
  nama: string;
  username: string;
  role: RoleStaf;
  aktif: boolean;
}

/** Data pelanggan laundry beserta total jumlah pesanan. */
export interface Pelanggan {
  id: number;
  nama: string;
  telepon: string;
  alamat: string;
  jumlahPesanan?: number;
}

/** Payload untuk membuat atau mengubah data pelanggan. */
export interface PelangganInput {
  nama: string;
  telepon: string;
  alamat: string;
}

/** Data jenis layanan laundry. */
export interface Layanan {
  id: number;
  nama: string;
  deskripsi: string;
  harga: number;
  satuan: SatuanLayanan;
  perJumlah: number;
  estimasiHari: number;
}

/** Payload untuk membuat atau mengubah jenis layanan. */
export interface LayananInput {
  nama: string;
  deskripsi: string;
  harga: number;
  satuan: SatuanLayanan;
  perJumlah: number;
  estimasiHari: number;
}

/** Data lengkap pesanan laundry beserta relasi pelanggan, layanan, dan staf. */
export interface Pesanan {
  id: number;
  nota: string;
  pelangganId: number;
  layananId: number;
  jumlah: number;
  hargaSatuan: number;
  totalHarga: number;
  statusCucian: StatusCucian;
  statusBayar: StatusBayar;
  tanggalMasuk: string;
  stafId: number;
  metodeLayanan?: MetodeLayanan;
  alamatAntar?: string;
  jadwalJemput?: string;
  biayaAntar?: number;
  catatan?: string;
  waktuBayar?: WaktuBayar;
  pelanggan: Pelanggan;
  layanan: Layanan;
  staf: {
    id: number;
    nama: string;
  };
}

/** Payload untuk membuat pesanan baru oleh pelanggan (dengan opsi Pick Up & Delivery). */
export interface PelangganPesananInput {
  layananId: number;
  jumlah: number;
  metodeLayanan: MetodeLayanan;
  alamatAntar?: string;
  jadwalJemput?: string;
  catatan?: string;
  waktuBayar?: WaktuBayar;
}

/** Payload untuk membuat pesanan baru oleh staf/admin. */
export interface PesananCreateInput {
  pelangganId: number;
  layananId: number;
  jumlah: number;
  statusCucian?: StatusCucian;
  statusBayar?: StatusBayar;
}

/** Ringkasan data untuk Dashboard dan Laporan dari /api/dashboard. */
export interface DashboardSummary {
  totalPesanan: number;
  totalPelanggan: number;
  totalLayanan: number;
  totalPendapatan: number;
  totalBelumBayar: number;
  transaksiLunas: number;
  perluDiproses: number;
  pesananSelesai: number;
  pendapatanBulanan: Array<{ bulan: string; total: number }>;
  pesananTerbaru: Pesanan[];
}

/** Hasil pelacakan nota publik dari /api/lacak/:nota. */
export interface LacakNotaResult {
  nota: string;
  layanan: string;
  jumlah: number;
  satuan: SatuanLayanan;
  totalHarga: number;
  statusCucian: StatusCucian;
  statusBayar: StatusBayar;
  tanggalMasuk: string;
  estimasiSelesai: string;
}

/** Data portal pelanggan yang sedang login (/api/auth/pelanggan/me). */
export interface PelangganPortalData {
  pelanggan: Pelanggan;
  pesanan: Pesanan[];
}
