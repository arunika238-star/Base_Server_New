import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { LaporanPage } from './pages/LaporanPage';
import { LayananPage } from './pages/LayananPage';
import { LoginPage } from './pages/LoginPage';
import { PelangganPage } from './pages/PelangganPage';
import { PembayaranPage } from './pages/PembayaranPage';
import { PesananPage } from './pages/PesananPage';
import { ProfilPage } from './pages/ProfilPage';
import { ProsesPage } from './pages/ProsesPage';
import { TOKEN_KEY } from './services/api';
import * as authService from './services/authService';
import * as dashboardService from './services/dashboardService';
import * as layananService from './services/layananService';
import * as pelangganService from './services/pelangganService';
import * as pesananService from './services/pesananService';
import type {
  DashboardSummary,
  Layanan,
  Pelanggan,
  Pesanan,
  Staf,
} from './types/laundry';
import { ambilPesanError } from './utils/format';

/**
 * Komponen akar aplikasi Laundry Ceria.
 * Mengelola sesi login berbasis JWT, sinkronisasi data dari server SQLite, dan routing halaman.
 */
export default function App() {
  const [user, setUser] = useState<Staf | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [customers, setCustomers] = useState<Pelanggan[]>([]);
  const [services, setServices] = useState<Layanan[]>([]);
  const [orders, setOrders] = useState<Pesanan[]>([]);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [toast, setToast] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  // Muat seluruh data domain laundry (Pelanggan, Layanan, Pesanan, Dashboard) dari server
  const loadLaundryData = useCallback(async () => {
    try {
      const [custData, servData, ordData, dashData] = await Promise.all([
        pelangganService.fetchPelanggan(),
        layananService.fetchLayanan(),
        pesananService.fetchPesanan(),
        dashboardService.fetchDashboard(),
      ]);
      setCustomers(custData);
      setServices(servData);
      setOrders(ordData);
      setSummary(dashData);
    } catch (err) {
      setToast(ambilPesanError(err, 'Gagal memuat data dari server'));
    }
  }, []);

  // Verifikasi token JWT saat aplikasi pertama kali dibuka
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setCheckingAuth(false);
      return;
    }

    authService
      .getMe()
      .then(async (staf) => {
        setUser(staf);
        await loadLaundryData();
      })
      .catch(() => {
        authService.logout();
        setUser(null);
      })
      .finally(() => setCheckingAuth(false));
  }, [loadLaundryData]);

  // Auto-hide notifikasi toast setelah 2.8 detik
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  // Arahkan ke /login jika belum login
  useEffect(() => {
    if (
      !checkingAuth &&
      !user &&
      !['/login', '/register'].includes(location.pathname)
    ) {
      navigate('/login');
    }
  }, [checkingAuth, user, location.pathname, navigate]);

  const handleAuthenticated = async (staf: Staf) => {
    setUser(staf);
    await loadLaundryData();
    navigate('/');
  };

  const handleLogout = useCallback(() => {
    authService.logout();
    setUser(null);
    setCustomers([]);
    setServices([]);
    setOrders([]);
    setSummary(null);
    navigate('/login');
  }, [navigate]);

  // Logout otomatis saat server mengembalikan 401 (sesi berakhir)
  useEffect(() => {
    const onUnauthorized = () => {
      handleLogout();
      setToast('Sesi login berakhir, silakan masuk kembali');
    };
    window.addEventListener('ceria:unauthorized', onUnauthorized);
    return () => window.removeEventListener('ceria:unauthorized', onUnauthorized);
  }, [handleLogout]);

  if (checkingAuth) {
    return (
      <div style={{ padding: 40, textAlign: 'center', color: '#596b60' }}>
        Menghubungkan ke server Laundry Ceria...
      </div>
    );
  }

  if (!user) {
    return (
      <Routes>
        <Route
          path="/register"
          element={
            <LoginPage
              key="register"
              registerMode
              onAuthenticated={handleAuthenticated}
            />
          }
        />
        <Route
          path="*"
          element={
            <LoginPage key="login" onAuthenticated={handleAuthenticated} />
          }
        />
      </Routes>
    );
  }

  const activeOrderCount = orders.filter(
    (o) => o.statusCucian !== 'selesai'
  ).length;

  return (
    <Layout
      user={user}
      activeOrderCount={activeOrderCount}
      toast={toast}
      onNotify={setToast}
      onLogout={handleLogout}
    >
      <Routes>
        <Route
          path="/"
          element={
            <DashboardPage
              user={user}
              orders={orders}
              customers={customers}
              services={services}
              onCreateOrder={() => navigate('/pesanan')}
            />
          }
        />
        <Route
          path="/pelanggan"
          element={
            <PelangganPage
              customers={customers}
              onRefresh={loadLaundryData}
              onNotify={setToast}
            />
          }
        />
        <Route
          path="/layanan"
          element={
            <LayananPage
              services={services}
              isOwner={user.role === 'owner'}
              onRefresh={loadLaundryData}
              onNotify={setToast}
            />
          }
        />
        <Route
          path="/pesanan"
          element={
            <PesananPage
              orders={orders}
              customers={customers}
              services={services}
              onRefresh={loadLaundryData}
              onNotify={setToast}
            />
          }
        />
        <Route
          path="/pembayaran"
          element={
            <PembayaranPage
              orders={orders}
              onRefresh={loadLaundryData}
              onNotify={setToast}
            />
          }
        />
        <Route
          path="/proses"
          element={
            <ProsesPage
              orders={orders}
              onRefresh={loadLaundryData}
              onNotify={setToast}
            />
          }
        />
        <Route
          path="/laporan"
          element={<LaporanPage orders={orders} summary={summary} />}
        />
        <Route
          path="/profil"
          element={
            <ProfilPage
              user={user}
              onUserUpdated={setUser}
              onNotify={setToast}
            />
          }
        />
      </Routes>
    </Layout>
  );
}
