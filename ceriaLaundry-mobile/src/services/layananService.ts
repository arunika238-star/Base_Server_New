import { api } from './api';
import type { ApiResponse, Layanan, LayananInput } from '../types/laundry';

/** Mengambil seluruh jenis layanan (endpoint publik, bisa dipakai Pelanggan & Staf). */
export async function fetchLayanan(): Promise<Layanan[]> {
  const res = await api.get<ApiResponse<Layanan[]>>('/layanan', 'none');
  return res.data;
}

export async function createLayanan(input: LayananInput): Promise<Layanan> {
  const res = await api.post<ApiResponse<Layanan>>('/layanan', input, 'staf');
  return res.data;
}

export async function updateLayanan(
  id: number,
  input: LayananInput
): Promise<Layanan> {
  const res = await api.put<ApiResponse<Layanan>>(`/layanan/${id}`, input, 'staf');
  return res.data;
}

export async function deleteLayanan(id: number): Promise<void> {
  await api.delete(`/layanan/${id}`, 'staf');
}
