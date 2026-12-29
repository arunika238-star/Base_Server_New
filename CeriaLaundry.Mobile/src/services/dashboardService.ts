import { api } from './api';
import type { ApiResponse, DashboardSummary } from '../types/laundry';

/** Mengambil ringkasan statistik dashboard & laporan dari server SQLite. */
export async function fetchDashboard(): Promise<DashboardSummary> {
  const res = await api.get<ApiResponse<DashboardSummary>>('/dashboard', 'staf');
  return res.data;
}
