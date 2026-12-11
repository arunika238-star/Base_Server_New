import api, { TOKEN_KEY } from './api';
import type { ApiResponse, Staf } from '../types/laundry';

interface AuthResult {
  token: string;
  staf: Staf;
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
