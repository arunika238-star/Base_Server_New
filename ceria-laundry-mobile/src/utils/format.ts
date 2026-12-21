import type { MetodeLayanan, StatusBayar, StatusCucian } from '../types/laundry';

/** Memformat angka menjadi format mata uang Rupiah (contoh: Rp35.000). */
export function formatRupiah(nominal: number): string {
  return 'Rp' + Number(nominal || 0).toLocaleString('id-ID');
}

/** Memformat string tanggal ISO menjadi tampilan tanggal lokal Indonesia. */
export function formatTanggal(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/** Mengambil inisial maksimal 2 huruf dari nama lengkap. */
export function getInitials(nama?: string): string {
  if (!nama) return 'LC';
  return nama
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

/** Daftar tahapan status cucian berurutan untuk UI dan filter. */
export const DAFTAR_STATUS_CUCIAN: Array<{ value: StatusCucian; label: string }> = [
  { value: 'diterima', label: 'Diterima' },
  { value: 'dicuci', label: 'Sedang Dicuci' },
  { value: 'disetrika', label: 'Disetrika' },
  { value: 'siap_diambil', label: 'Siap Diambil' },
  { value: 'selesai', label: 'Selesai' },
];

/** Mengubah kode status cucian dari database menjadi label yang mudah dibaca. */
export function labelStatusCucian(status: StatusCucian): string {
  const found = DAFTAR_STATUS_CUCIAN.find((item) => item.value === status);
  return found ? found.label : status;
}

/** Opsi metode Pick Up & Delivery beserta ongkos antar-jemput. */
export const DAFTAR_METODE_LAYANAN: Array<{
  value: MetodeLayanan;
  label: string;
  shortLabel: string;
  desc: string;
  biaya: number;
}> = [
  {
    value: 'antar_sendiri',
    label: 'Antar & Ambil Sendiri',
    shortLabel: 'Datang ke Outlet',
    desc: 'Serahkan dan ambil cucian langsung di outlet Laundry Ceria.',
    biaya: 0,
  },
  {
    value: 'pickup',
    label: 'Pick Up (Jemput di Rumah)',
    shortLabel: 'Pick Up',
    desc: 'Kurir menjemput cucian kotor ke rumah Anda, ambil selesai di outlet.',
    biaya: 5000,
  },
  {
    value: 'delivery',
    label: 'Delivery (Antar ke Rumah)',
    shortLabel: 'Delivery',
    desc: 'Antar cucian ke outlet, kurir mengantar cucian bersih ke rumah.',
    biaya: 5000,
  },
  {
    value: 'pickup_delivery',
    label: 'Pick Up + Delivery',
    shortLabel: 'Antar-Jemput',
    desc: 'Kurir jemput cucian kotor dan antar kembali setelah selesai.',
    biaya: 8000,
  },
];

/** Mengubah kode metode layanan menjadi label singkat yang mudah dibaca. */
export function labelMetodeLayanan(metode?: MetodeLayanan): string {
  const found = DAFTAR_METODE_LAYANAN.find((m) => m.value === metode);
  return found ? found.shortLabel : 'Datang ke Outlet';
}

/** Mengubah kode status bayar dari database menjadi label yang mudah dibaca. */
export function labelStatusBayar(status: StatusBayar): string {
  return status === 'lunas' ? 'Lunas' : 'Belum Bayar';
}

/** Mengambil pesan error yang ramah pengguna dari error API atau Error standar. */
export function ambilPesanError(
  err: unknown,
  fallback = 'Terjadi kesalahan saat menghubungi server'
): string {
  if (err instanceof Error && err.message) {
    return err.message;
  }
  return fallback;
}
