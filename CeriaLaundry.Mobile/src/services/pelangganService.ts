import { api } from './api';
import type { ApiResponse, Pelanggan, PelangganInput } from '../types/laundry';

export async function fetchPelanggan(): Promise<Pelanggan[]> {
  const res = await api.get<ApiResponse<Pelanggan[]>>('/pelanggan', 'staf');
  return res.data;
}

export async function createPelanggan(input: PelangganInput): Promise<Pelanggan> {
  const res = await api.post<ApiResponse<Pelanggan>>('/pelanggan', input, 'staf');
  return res.data;
}

export async function updatePelanggan(
  id: number,
  input: PelangganInput
): Promise<Pelanggan> {
  const res = await api.put<ApiResponse<Pelanggan>>(
    `/pelanggan/${id}`,
    input,
    'staf'
  );
  return res.data;
}

export async function deletePelanggan(id: number): Promise<void> {
  await api.delete(`/pelanggan/${id}`, 'staf');
}
