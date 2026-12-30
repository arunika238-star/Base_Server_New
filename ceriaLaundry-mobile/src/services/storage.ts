import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AppUserRole } from '../types/laundry';

export const STORAGE_KEYS = {
  staffToken: 'ceria_token',
  customerToken: 'ceria_pelanggan_token',
  activeRole: 'ceria_active_role',
  apiBaseUrl: 'ceria_api_base_url',
} as const;

export async function getStaffToken(): Promise<string | null> {
  return AsyncStorage.getItem(STORAGE_KEYS.staffToken);
}

export async function setStaffToken(token: string): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.staffToken, token);
  await AsyncStorage.setItem(STORAGE_KEYS.activeRole, 'staf');
}

export async function clearStaffToken(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEYS.staffToken);
  const role = await AsyncStorage.getItem(STORAGE_KEYS.activeRole);
  if (role === 'staf') {
    await AsyncStorage.removeItem(STORAGE_KEYS.activeRole);
  }
}

export async function getCustomerToken(): Promise<string | null> {
  return AsyncStorage.getItem(STORAGE_KEYS.customerToken);
}

export async function setCustomerToken(token: string): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.customerToken, token);
  await AsyncStorage.setItem(STORAGE_KEYS.activeRole, 'pelanggan');
}

export async function clearCustomerToken(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEYS.customerToken);
  const role = await AsyncStorage.getItem(STORAGE_KEYS.activeRole);
  if (role === 'pelanggan') {
    await AsyncStorage.removeItem(STORAGE_KEYS.activeRole);
  }
}

export async function getActiveRole(): Promise<AppUserRole | null> {
  const value = await AsyncStorage.getItem(STORAGE_KEYS.activeRole);
  if (value === 'staf' || value === 'pelanggan') return value;
  return null;
}

export async function getSavedApiBaseUrl(): Promise<string | null> {
  return AsyncStorage.getItem(STORAGE_KEYS.apiBaseUrl);
}

export async function saveApiBaseUrl(url: string): Promise<void> {
  const trimmed = url.trim().replace(/\/+$/, '');
  if (!trimmed) {
    await AsyncStorage.removeItem(STORAGE_KEYS.apiBaseUrl);
    return;
  }
  await AsyncStorage.setItem(STORAGE_KEYS.apiBaseUrl, trimmed);
}
