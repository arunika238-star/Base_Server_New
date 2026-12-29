import { api } from './api';
import type {
  ApiResponse,
  Pesanan,
  PesananCreateInput,
  StatusBayar,
  StatusCucian,
} from '../types/laundry';

export async function fetchPesanan(): Promise<Pesanan[]> {
  const res = await api.get<ApiResponse<Pesanan[]>>('/pesanan', 'staf');
  return res.data;
}

export async function createPesanan(input: PesananCreateInput): Promise<Pesanan> {
  const res = await api.post<ApiResponse<Pesanan>>('/pesanan', input, 'staf');
  return res.data;
}

export async function updateStatusPesanan(
  id: number,
  payload: { statusCucian?: StatusCucian; statusBayar?: StatusBayar }
): Promise<Pesanan> {
  const res = await api.patch<ApiResponse<Pesanan>>(
    `/pesanan/${id}/status`,
    payload,
    'staf'
  );
  return res.data;
}

export async function deletePesanan(id: number): Promise<void> {
  await api.delete(`/pesanan/${id}`, 'staf');
}
