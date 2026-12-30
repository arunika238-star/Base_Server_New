import api from './api';
import type {
  ApiResponse,
  Pesanan,
  PesananCreateInput,
  StatusBayar,
  StatusCucian,
} from '../types/laundry';

/** Mengambil seluruh pesanan laundry dari server SQLite. */
export async function fetchPesanan(): Promise<Pesanan[]> {
  const res = await api.get<ApiResponse<Pesanan[]>>('/pesanan');
  return res.data.data;
}

/** Membuat pesanan laundry baru di server SQLite. */
export async function createPesanan(input: PesananCreateInput): Promise<Pesanan> {
  const res = await api.post<ApiResponse<Pesanan>>('/pesanan', input);
  return res.data.data;
}

/** Memperbarui status cucian dan/atau status pembayaran pada pesanan tertentu. */
export async function updateStatusPesanan(
  id: number,
  payload: { statusCucian?: StatusCucian; statusBayar?: StatusBayar }
): Promise<Pesanan> {
  const res = await api.patch<ApiResponse<Pesanan>>(`/pesanan/${id}/status`, payload);
  return res.data.data;
}

/** Menghapus pesanan berdasarkan ID. */
export async function deletePesanan(id: number): Promise<void> {
  await api.delete(`/pesanan/${id}`);
}
