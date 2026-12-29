import type {
  MetodeLayanan,
  StatusBayar,
  StatusCucian,
  WaktuBayar,
} from '../types/laundry';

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

/** Opsi waktu pembayaran tunai (Cash Only) untuk pelanggan. */
export const DAFTAR_WAKTU_BAYAR: Array<{
  value: WaktuBayar;
  label: string;
  shortLabel: string;
  desc: string;
}> = [
  {
    value: 'bayar_outlet',
    label: 'Bayar Tunai di Outlet',
    shortLabel: 'Tunai di Outlet',
    desc: 'Bayar langsung ke kasir saat menyerahkan atau mengambil cucian di outlet.',
  },
  {
    value: 'bayar_kurir',
    label: 'Bayar Tunai ke Kurir',
    shortLabel: 'Tunai ke Kurir',
    desc: 'Siapkan uang tunai saat kurir menjemput atau mengantar cucian Anda.',
  },
];

/** Mengubah kode waktu bayar tunai menjadi label yang mudah dibaca. */
export function labelWaktuBayar(waktu?: WaktuBayar): string {
  const found = DAFTAR_WAKTU_BAYAR.find((w) => w.value === waktu);
  return found ? found.shortLabel : 'Tunai di Outlet';
}

/** Mengembalikan instruksi pembayaran tunai berdasarkan waktu bayar dan metode layanan. */
export function instruksiBayarTunai(
  waktu?: WaktuBayar,
  metode?: MetodeLayanan
): string {
  if (waktu === 'bayar_kurir' && metode && metode !== 'antar_sendiri') {
    if (metode === 'pickup') {
      return 'Bayarkan uang tunai langsung kepada kurir saat penjemputan cucian kotor.';
    }
    if (metode === 'delivery') {
      return 'Bayarkan uang tunai langsung kepada kurir saat cucian bersih diantar ke rumah.';
    }
    return 'Bayarkan uang tunai langsung kepada kurir saat penjemputan atau pengantaran cucian.';
  }
  return 'Bayarkan uang tunai langsung di kasir outlet Laundry Ceria saat menyerahkan atau mengambil cucian.';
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
