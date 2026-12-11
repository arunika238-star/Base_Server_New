import api, { CUSTOMER_TOKEN_KEY, TOKEN_KEY } from './api';
import type {
  ApiResponse,
  LacakNotaResult,
  Pelanggan,
  PelangganPesananInput,
  PelangganPortalData,
  Pesanan,
  Staf,
} from '../types/laundry';

interface AuthResult {
  token: string;
  staf: Staf;
}

interface PelangganAuthResult {
  token: string;
  pelanggan: Pelanggan;
}

/** Login ke server menggunakan username dan password. */
export async function login(username: string, password: string): Promise<AuthResult> {
  const res = await api.post<ApiResponse<AuthResult>>('/auth/login', {
    username,
    password,
  });
  localStorage.setItem(TOKEN_KEY, res.data.data.token);
  return res.data.data;
}

/** Mendaftarkan akun baru ke server. */
export async function register(
  nama: string,
  username: string,
  password: string
): Promise<AuthResult> {
  const res = await api.post<ApiResponse<AuthResult>>('/auth/register', {
    nama,
    username,
    password,
  });
  localStorage.setItem(TOKEN_KEY, res.data.data.token);
  return res.data.data;
}

/** Mengambil data akun yang sedang login berdasarkan token JWT. */
export async function getMe(): Promise<Staf> {
  const res = await api.get<ApiResponse<Staf>>('/auth/me');
  return res.data.data;
}

/** Memperbarui profil akun (nama dan/atau password baru) di server. */
export async function updateProfile(nama: string, password?: string): Promise<Staf> {
  const res = await api.put<ApiResponse<Staf>>('/auth/profile', {
    nama,
    password: password || undefined,
  });
  return res.data.data;
}

/** Menghapus token sesi saat logout. */
export function logout(): void {
  localStorage.removeItem(TOKEN_KEY);
}

/** Login pelanggan menggunakan nomor telepon dan kata sandi. */
export async function loginPelanggan(
  telepon: string,
  password: string
): Promise<PelangganAuthResult> {
  const res = await api.post<ApiResponse<PelangganAuthResult>>(
    '/auth/pelanggan/login',
    { telepon, password }
  );
  localStorage.setItem(CUSTOMER_TOKEN_KEY, res.data.data.token);
  return res.data.data;
}

/** Mendaftarkan atau mengaktifkan akun pelanggan baru. */
export async function registerPelanggan(
  nama: string,
  telepon: string,
  alamat: string,
  password: string
): Promise<PelangganAuthResult> {
  const res = await api.post<ApiResponse<PelangganAuthResult>>(
    '/auth/pelanggan/register',
    { nama, telepon, alamat, password }
  );
  localStorage.setItem(CUSTOMER_TOKEN_KEY, res.data.data.token);
  return res.data.data;
}

/** Mengambil profil dan daftar pesanan pelanggan yang sedang login. */
export async function getMePelanggan(): Promise<PelangganPortalData> {
  const res = await api.get<ApiResponse<PelangganPortalData>>(
    '/auth/pelanggan/me'
  );
  return res.data.data;
}

/** Menghapus token sesi pelanggan saat logout. */
export function logoutPelanggan(): void {
  localStorage.removeItem(CUSTOMER_TOKEN_KEY);
}

/** Melacak status pesanan berdasarkan nomor nota secara publik. */
export async function lacakNota(nota: string): Promise<LacakNotaResult> {
  const res = await api.get<ApiResponse<LacakNotaResult>>(
    `/lacak/${encodeURIComponent(nota.trim().toUpperCase())}`
  );
  return res.data.data;
}

/** Pelanggan membuat pesanan baru (termasuk opsi Pick Up & Delivery). */
export async function createPesananPelanggan(
  payload: PelangganPesananInput
): Promise<Pesanan> {
  const res = await api.post<ApiResponse<Pesanan>>(
    '/auth/pelanggan/pesanan',
    payload
  );
  return res.data.data;
}

/** Pelanggan membatalkan pesanan yang masih berstatus diterima dan belum bayar. */
export async function cancelPesananPelanggan(id: number): Promise<void> {
  await api.delete(`/auth/pelanggan/pesanan/${id}`);
}

/** Pelanggan memperbarui nama, alamat default, atau kata sandi. */
export async function updateProfilePelanggan(
  nama: string,
  alamat: string,
  password?: string
): Promise<Pelanggan> {
  const res = await api.put<ApiResponse<Pelanggan>>(
    '/auth/pelanggan/profile',
    {
      nama,
      alamat,
      password: password || undefined,
    }
  );
  return res.data.data;
}
