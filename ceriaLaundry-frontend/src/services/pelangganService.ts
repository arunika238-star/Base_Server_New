import api from './api';
import type { ApiResponse, Pelanggan, PelangganInput } from '../types/laundry';

/** Mengambil seluruh daftar pelanggan dari server SQLite. */
export async function fetchPelanggan(): Promise<Pelanggan[]> {
  const res = await api.get<ApiResponse<Pelanggan[]>>('/pelanggan');
  return res.data.data;
}

/** Menambahkan pelanggan baru ke server SQLite. */
export async function createPelanggan(input: PelangganInput): Promise<Pelanggan> {
  const res = await api.post<ApiResponse<Pelanggan>>('/pelanggan', input);
  return res.data.data;
}

/** Memperbarui data pelanggan berdasarkan ID. */
export async function updatePelanggan(
  id: number,
  input: PelangganInput
): Promise<Pelanggan> {
  const res = await api.put<ApiResponse<Pelanggan>>(`/pelanggan/${id}`, input);
  return res.data.data;
}

/** Menghapus pelanggan berdasarkan ID. */
export async function deletePelanggan(id: number): Promise<void> {
  await api.delete(`/pelanggan/${id}`);
}
