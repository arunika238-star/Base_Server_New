import Constants from 'expo-constants';
import { Platform } from 'react-native';
import { getSavedApiBaseUrl, saveApiBaseUrl } from '../services/storage';

const DEFAULT_PORT = 3000;

/**
 * Menghitung URL default backend secara otomatis sesuai environment:
 * 1. EXPO_PUBLIC_API_URL dari .env jika diisi
 * 2. IP host dev server Expo (cocok untuk HP fisik lewat Expo Go)
 * 3. 10.0.2.2 untuk Android emulator
 * 4. localhost untuk iOS simulator / web
 */
export function getDefaultApiBaseUrl(): string {
  const envUrl = process.env.EXPO_PUBLIC_API_URL;
  if (envUrl && envUrl.trim()) {
    return envUrl.trim().replace(/\/+$/, '');
  }

  const hostUri =
    Constants.expoConfig?.hostUri ||
    (Constants as unknown as { manifest2?: { extra?: { expoClient?: { hostUri?: string } } } })
      .manifest2?.extra?.expoClient?.hostUri;

  if (hostUri) {
    const host = hostUri.split(':')[0];
    if (host && host !== 'localhost' && host !== '127.0.0.1') {
      return `http://${host}:${DEFAULT_PORT}/api`;
    }
  }

  if (Platform.OS === 'android') {
    return `http://10.0.2.2:${DEFAULT_PORT}/api`;
  }

  return `http://localhost:${DEFAULT_PORT}/api`;
}

let cachedBaseUrl: string | null = null;

/** Mengambil base URL API aktif (prioritas: custom tersimpan di HP > default). */
export async function resolveApiBaseUrl(): Promise<string> {
  if (cachedBaseUrl) return cachedBaseUrl;
  const saved = await getSavedApiBaseUrl();
  const resolved = saved || getDefaultApiBaseUrl();
  cachedBaseUrl = resolved;
  return resolved;
}

/** Mengubah dan menyimpan URL server secara manual dari layar Pengaturan/Login. */
export async function updateApiBaseUrl(url: string): Promise<string> {
  const normalized = url.trim().replace(/\/+$/, '');
  await saveApiBaseUrl(normalized);
  cachedBaseUrl = normalized || getDefaultApiBaseUrl();
  return cachedBaseUrl;
}

/** Mengembalikan URL server ke nilai default otomatis. */
export async function resetApiBaseUrl(): Promise<string> {
  await saveApiBaseUrl('');
  cachedBaseUrl = getDefaultApiBaseUrl();
  return cachedBaseUrl;
}
