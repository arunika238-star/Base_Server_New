import { resolveApiBaseUrl } from '../config/apiConfig';
import {
  clearCustomerToken,
  clearStaffToken,
  getCustomerToken,
  getStaffToken,
} from './storage';

const REQUEST_TIMEOUT_MS = 10000;

export class ApiError extends Error {
  status: number;
  detail?: string | null;

  constructor(message: string, status: number, detail?: string | null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.detail = detail;
  }
}

type UnauthorizedHandler = (scope: 'staf' | 'pelanggan') => void;
let unauthorizedHandler: UnauthorizedHandler | null = null;

/** Mendaftarkan callback global ketika server mengembalikan 401 (token kedaluwarsa/tidak valid). */
export function setUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
  unauthorizedHandler = handler;
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  /** Override token scope jika diperlukan; default otomatis berdasarkan path URL. */
  authScope?: 'staf' | 'pelanggan' | 'none';
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = 'GET', body, authScope } = options;
  const baseUrl = await resolveApiBaseUrl();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${baseUrl}${normalizedPath}`;

  const isPelangganApi = normalizedPath.includes('/auth/pelanggan');
  const scope = authScope ?? (isPelangganApi ? 'pelanggan' : 'staf');

  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (scope === 'pelanggan') {
    const token = await getCustomerToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  } else if (scope === 'staf') {
    const token = await getStaffToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const text = await response.text();
    let json: { success?: boolean; message?: string; data?: unknown; error?: string | null } = {};
    if (text) {
      try {
        json = JSON.parse(text);
      } catch {
        throw new ApiError(
          `Respons server tidak valid (HTTP ${response.status})`,
          response.status
        );
      }
    }

    const isAuthAttempt =
      normalizedPath.includes('/auth/login') ||
      normalizedPath.includes('/auth/register') ||
      normalizedPath.includes('/auth/pelanggan/login') ||
      normalizedPath.includes('/auth/pelanggan/register');

    if (response.status === 401 && !isAuthAttempt && scope !== 'none') {
      if (scope === 'pelanggan') {
        await clearCustomerToken();
      } else {
        await clearStaffToken();
      }
      unauthorizedHandler?.(scope);
    }

    if (!response.ok) {
      throw new ApiError(
        json.message || `Permintaan gagal (HTTP ${response.status})`,
        response.status,
        json.error
      );
    }

    return json as T;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof Error && err.name === 'AbortError') {
      throw new ApiError(
        `Koneksi ke server (${baseUrl}) timeout. Pastikan server berjalan dan IP sudah benar.`,
        0
      );
    }
    throw new ApiError(
      `Tidak dapat terhubung ke server (${baseUrl}). Periksa jaringan Wi-Fi dan status server.`,
      0
    );
  } finally {
    clearTimeout(timer);
  }
}

export const api = {
  get: <T>(path: string, authScope?: RequestOptions['authScope']) =>
    apiRequest<T>(path, { method: 'GET', authScope }),
  post: <T>(path: string, body?: unknown, authScope?: RequestOptions['authScope']) =>
    apiRequest<T>(path, { method: 'POST', body, authScope }),
  put: <T>(path: string, body?: unknown, authScope?: RequestOptions['authScope']) =>
    apiRequest<T>(path, { method: 'PUT', body, authScope }),
  patch: <T>(path: string, body?: unknown, authScope?: RequestOptions['authScope']) =>
    apiRequest<T>(path, { method: 'PATCH', body, authScope }),
  delete: <T>(path: string, authScope?: RequestOptions['authScope']) =>
    apiRequest<T>(path, { method: 'DELETE', authScope }),
};
