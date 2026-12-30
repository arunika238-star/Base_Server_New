import api from './api';
import type { ApiResponse, Layanan, LayananInput } from '../types/laundry';

/** Mengambil seluruh jenis layanan dari server SQLite. */
export async function fetchLayanan(): Promise<Layanan[]> {
  const res = await api.get<ApiResponse<Layanan[]>>('/layanan');
  return res.data.data;
}

/** Menambahkan jenis layanan baru ke server SQLite. */
export async function createLayanan(input: LayananInput): Promise<Layanan> {
  const res = await api.post<ApiResponse<Layanan>>('/layanan', input);
  return res.data.data;
}

/** Memperbarui data jenis layanan berdasarkan ID. */
export async function updateLayanan(
  id: number,
  input: LayananInput
): Promise<Layanan> {
  const res = await api.put<ApiResponse<Layanan>>(`/layanan/${id}`, input);
  return res.data.data;
}

/** Menghapus jenis layanan berdasarkan ID. */
export async function deleteLayanan(id: number): Promise<void> {
  await api.delete(`/layanan/${id}`);
}
