import { api } from './api';
import {
  clearCustomerToken,
  clearStaffToken,
  setCustomerToken,
  setStaffToken,
} from './storage';
import type {
  ApiResponse,
  LacakNotaResult,
  Pelanggan,
  PelangganPesananInput,
  PelangganPortalData,
  Pesanan,
  Staf,
} from '../types/laundry';

export interface StaffAuthResult {
  token: string;
  staf: Staf;
}

export interface PelangganAuthResult {
  token: string;
  pelanggan: Pelanggan;
}

/* ==================== Staf / Owner Auth ==================== */

export async function loginStaf(
  username: string,
  password: string
): Promise<StaffAuthResult> {
  const res = await api.post<ApiResponse<StaffAuthResult>>(
    '/auth/login',
    { username, password },
    'none'
  );
  await setStaffToken(res.data.token);
  return res.data;
}

export async function registerStaf(
  nama: string,
  username: string,
  password: string
): Promise<StaffAuthResult> {
  const res = await api.post<ApiResponse<StaffAuthResult>>(
    '/auth/register',
    { nama, username, password },
    'none'
  );
  await setStaffToken(res.data.token);
  return res.data;
}

export async function getMeStaf(): Promise<Staf> {
  const res = await api.get<ApiResponse<Staf>>('/auth/me', 'staf');
  return res.data;
}

export async function updateProfileStaf(
  nama: string,
  password?: string
): Promise<Staf> {
  const res = await api.put<ApiResponse<Staf>>(
    '/auth/profile',
    { nama, password: password || undefined },
    'staf'
  );
  return res.data;
}

export async function logoutStaf(): Promise<void> {
  await clearStaffToken();
}

/* ==================== Pelanggan Auth & Portal ==================== */

export async function loginPelanggan(
  telepon: string,
  password: string
): Promise<PelangganAuthResult> {
  const res = await api.post<ApiResponse<PelangganAuthResult>>(
    '/auth/pelanggan/login',
    { telepon, password },
    'none'
  );
  await setCustomerToken(res.data.token);
  return res.data;
}

export async function registerPelanggan(
  nama: string,
  telepon: string,
  alamat: string,
  password: string
): Promise<PelangganAuthResult> {
  const res = await api.post<ApiResponse<PelangganAuthResult>>(
    '/auth/pelanggan/register',
    { nama, telepon, alamat, password },
    'none'
  );
  await setCustomerToken(res.data.token);
  return res.data;
}

export async function getMePelanggan(): Promise<PelangganPortalData> {
  const res = await api.get<ApiResponse<PelangganPortalData>>(
    '/auth/pelanggan/me',
    'pelanggan'
  );
  return res.data;
}

export async function updateProfilePelanggan(
  nama: string,
  alamat: string,
  password?: string
): Promise<Pelanggan> {
  const res = await api.put<ApiResponse<Pelanggan>>(
    '/auth/pelanggan/profile',
    { nama, alamat, password: password || undefined },
    'pelanggan'
  );
  return res.data;
}

export async function createPesananPelanggan(
  payload: PelangganPesananInput
): Promise<Pesanan> {
  const res = await api.post<ApiResponse<Pesanan>>(
    '/auth/pelanggan/pesanan',
    payload,
    'pelanggan'
  );
  return res.data;
}

export async function cancelPesananPelanggan(id: number): Promise<void> {
  await api.delete(`/auth/pelanggan/pesanan/${id}`, 'pelanggan');
}

export async function logoutPelanggan(): Promise<void> {
  await clearCustomerToken();
}

/* ==================== Publik: Lacak Nota ==================== */

export async function lacakNota(nota: string): Promise<LacakNotaResult> {
  const res = await api.get<ApiResponse<LacakNotaResult>>(
    `/lacak/${encodeURIComponent(nota.trim().toUpperCase())}`,
    'none'
  );
  return res.data;
}
