import type { StatusBayar, StatusCucian } from '../types/laundry';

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

/** Mengubah kode status bayar dari database menjadi label yang mudah dibaca. */
export function labelStatusBayar(status: StatusBayar): string {
  return status === 'lunas' ? 'Lunas' : 'Belum Bayar';
}

/** Mengambil pesan error yang ramah pengguna dari error Axios atau Error standar. */
export function ambilPesanError(err: unknown, fallback = 'Terjadi kesalahan pada server'): string {
  if (typeof err === 'object' && err !== null && 'response' in err) {
    const resp = (err as { response?: { data?: { message?: string } } }).response;
    if (resp?.data?.message) return resp.data.message;
  }
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}
