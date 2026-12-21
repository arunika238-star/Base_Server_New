import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { setUnauthorizedHandler } from '../services/api';
import {
  getMePelanggan,
  getMeStaf,
  loginPelanggan,
  loginStaf,
  logoutPelanggan,
  logoutStaf,
  registerPelanggan,
  registerStaf,
} from '../services/authService';
import {
  clearCustomerToken,
  clearStaffToken,
  getActiveRole,
  getCustomerToken,
  getStaffToken,
} from '../services/storage';
import type { AppUserRole, Pelanggan, Pesanan, Staf } from '../types/laundry';

interface AuthContextValue {
  isBootstrapping: boolean;
  role: AppUserRole | null;
  staf: Staf | null;
  pelanggan: Pelanggan | null;
  pesananPelanggan: Pesanan[];
  signInPelanggan: (telepon: string, password: string) => Promise<void>;
  signUpPelanggan: (
    nama: string,
    telepon: string,
    alamat: string,
    password: string
  ) => Promise<void>;
  signInStaf: (username: string, password: string) => Promise<void>;
  signUpStaf: (nama: string, username: string, password: string) => Promise<void>;
  refreshPelangganData: () => Promise<void>;
  setPelangganState: (data: Pelanggan) => void;
  setStafState: (data: Staf) => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  const [role, setRole] = useState<AppUserRole | null>(null);
  const [staf, setStaf] = useState<Staf | null>(null);
  const [pelanggan, setPelanggan] = useState<Pelanggan | null>(null);
  const [pesananPelanggan, setPesananPelanggan] = useState<Pesanan[]>([]);

  const clearState = useCallback(() => {
    setRole(null);
    setStaf(null);
    setPelanggan(null);
    setPesananPelanggan([]);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler((scope) => {
      if (scope === 'pelanggan') {
        setPelanggan(null);
        setPesananPelanggan([]);
        setRole((prev) => (prev === 'pelanggan' ? null : prev));
      } else {
        setStaf(null);
        setRole((prev) => (prev === 'staf' ? null : prev));
      }
    });

    return () => setUnauthorizedHandler(null);
  }, []);

  // Auto-restore sesi dari AsyncStorage saat aplikasi pertama dibuka
  useEffect(() => {
    let mounted = true;

    async function bootstrap() {
      try {
        const activeRole = await getActiveRole();

        if (activeRole === 'pelanggan') {
          const token = await getCustomerToken();
          if (token) {
            const portal = await getMePelanggan();
            if (mounted) {
              setPelanggan(portal.pelanggan);
              setPesananPelanggan(portal.pesanan);
              setRole('pelanggan');
            }
            return;
          }
        }

        if (activeRole === 'staf') {
          const token = await getStaffToken();
          if (token) {
            const profile = await getMeStaf();
            if (mounted) {
              setStaf(profile);
              setRole('staf');
            }
            return;
          }
        }
      } catch {
        await clearCustomerToken();
        await clearStaffToken();
        if (mounted) clearState();
      } finally {
        if (mounted) setIsBootstrapping(false);
      }
    }

    bootstrap();
    return () => {
      mounted = false;
    };
  }, [clearState]);

  const refreshPelangganData = useCallback(async () => {
    const portal = await getMePelanggan();
    setPelanggan(portal.pelanggan);
    setPesananPelanggan(portal.pesanan);
  }, []);

  const signInPelanggan = useCallback(async (telepon: string, password: string) => {
    await loginPelanggan(telepon, password);
    const portal = await getMePelanggan();
    setStaf(null);
    setPelanggan(portal.pelanggan);
    setPesananPelanggan(portal.pesanan);
    setRole('pelanggan');
  }, []);

  const signUpPelanggan = useCallback(
    async (nama: string, telepon: string, alamat: string, password: string) => {
      await registerPelanggan(nama, telepon, alamat, password);
      const portal = await getMePelanggan();
      setStaf(null);
      setPelanggan(portal.pelanggan);
      setPesananPelanggan(portal.pesanan);
      setRole('pelanggan');
    },
    []
  );

  const signInStaf = useCallback(async (username: string, password: string) => {
    const res = await loginStaf(username, password);
    setPelanggan(null);
    setPesananPelanggan([]);
    setStaf(res.staf);
    setRole('staf');
  }, []);

  const signUpStaf = useCallback(
    async (nama: string, username: string, password: string) => {
      const res = await registerStaf(nama, username, password);
      setPelanggan(null);
      setPesananPelanggan([]);
      setStaf(res.staf);
      setRole('staf');
    },
    []
  );

  const signOut = useCallback(async () => {
    await Promise.all([logoutPelanggan(), logoutStaf()]);
    clearState();
  }, [clearState]);

  const value = useMemo<AuthContextValue>(
    () => ({
      isBootstrapping,
      role,
      staf,
      pelanggan,
      pesananPelanggan,
      signInPelanggan,
      signUpPelanggan,
      signInStaf,
      signUpStaf,
      refreshPelangganData,
      setPelangganState: setPelanggan,
      setStafState: setStaf,
      signOut,
    }),
    [
      isBootstrapping,
      role,
      staf,
      pelanggan,
      pesananPelanggan,
      signInPelanggan,
      signUpPelanggan,
      signInStaf,
      signUpStaf,
      refreshPelangganData,
      signOut,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider');
  }
  return ctx;
}
