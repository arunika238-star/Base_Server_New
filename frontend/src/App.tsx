import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CustomerLoginPage } from './pages/CustomerLoginPage';
import { CustomerPortalPage } from './pages/CustomerPortalPage';
import { DashboardPage } from './pages/DashboardPage';
import { LaporanPage } from './pages/LaporanPage';
import { LayananPage } from './pages/LayananPage';
import { LoginPage } from './pages/LoginPage';
import { PelangganPage } from './pages/PelangganPage';
import { PembayaranPage } from './pages/PembayaranPage';
import { PesananPage } from './pages/PesananPage';
import { ProfilPage } from './pages/ProfilPage';
import { ProsesPage } from './pages/ProsesPage';
import { CUSTOMER_TOKEN_KEY, TOKEN_KEY } from './services/api';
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

const PUBLIC_AUTH_PATHS = [
  '/login',
  '/register',
  '/pelanggan/login',
  '/login-pelanggan',
  '/pelanggan/register',
  '/daftar-pelanggan',
];

/**
 * Komponen akar aplikasi Laundry Ceria.
 * Mengelola sesi login staf dan pelanggan berbasis JWT, sinkronisasi data dari server SQLite, dan routing halaman.
 */
export default function App() {
  const [user, setUser] = useState<Staf | null>(null);
  const [customer, setCustomer] = useState<Pelanggan | null>(null);
  const [customerOrders, setCustomerOrders] = useState<Pesanan[]>([]);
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

  // Muat data portal pelanggan yang sedang login
  const loadCustomerPortalData = useCallback(async () => {
    try {
      const [portalData, servData] = await Promise.all([
        authService.getMePelanggan(),
        layananService.fetchLayanan(),
      ]);
      setCustomer(portalData.pelanggan);
      setCustomerOrders(portalData.pesanan);
      setServices(servData);
    } catch (err) {
      setToast(ambilPesanError(err, 'Gagal memuat data portal pelanggan'));
    }
  }, []);

  // Verifikasi token JWT (staf atau pelanggan) saat aplikasi pertama kali dibuka
  useEffect(() => {
    const staffToken = localStorage.getItem(TOKEN_KEY);
    const customerToken = localStorage.getItem(CUSTOMER_TOKEN_KEY);

    if (!staffToken && !customerToken) {
      setCheckingAuth(false);
      return;
    }

    const initSession = async () => {
      if (staffToken) {
        try {
          const staf = await authService.getMe();
          setUser(staf);
          await loadLaundryData();
          return;
        } catch {
          authService.logout();
          setUser(null);
        }
      }

      if (customerToken) {
        try {
          const [portalData, servData] = await Promise.all([
            authService.getMePelanggan(),
            layananService.fetchLayanan(),
          ]);
          setCustomer(portalData.pelanggan);
          setCustomerOrders(portalData.pesanan);
          setServices(servData);
        } catch {
          authService.logoutPelanggan();
          setCustomer(null);
        }
      }
    };

    initSession().finally(() => setCheckingAuth(false));
  }, [loadLaundryData]);

  // Auto-hide notifikasi toast setelah 2.8 detik
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  // Arahkan ke halaman login yang sesuai jika belum login
  useEffect(() => {
    if (checkingAuth || user || customer) return;
    if (!PUBLIC_AUTH_PATHS.includes(location.pathname)) {
      navigate('/login');
    }
  }, [checkingAuth, user, customer, location.pathname, navigate]);

  const handleAuthenticated = async (staf: Staf) => {
    authService.logoutPelanggan();
    setCustomer(null);
    setCustomerOrders([]);
    setUser(staf);
    await loadLaundryData();
    navigate('/');
  };

  const handleCustomerAuthenticated = async (pelanggan: Pelanggan) => {
    authService.logout();
    setUser(null);
    setCustomer(pelanggan);
    await loadCustomerPortalData();
    navigate('/portal');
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

  const handleCustomerLogout = useCallback(() => {
    authService.logoutPelanggan();
    setCustomer(null);
    setCustomerOrders([]);
    setServices([]);
    navigate('/pelanggan/login');
  }, [navigate]);

  // Logout otomatis saat server mengembalikan 401 (sesi berakhir)
  useEffect(() => {
    const onUnauthorized = () => {
      handleLogout();
      setToast('Sesi login berakhir, silakan masuk kembali');
    };
    const onCustomerUnauthorized = () => {
      handleCustomerLogout();
      setToast('Sesi pelanggan berakhir, silakan masuk kembali');
    };
    window.addEventListener('ceria:unauthorized', onUnauthorized);
    window.addEventListener(
      'ceria:pelanggan-unauthorized',
      onCustomerUnauthorized
    );
    return () => {
      window.removeEventListener('ceria:unauthorized', onUnauthorized);
      window.removeEventListener(
        'ceria:pelanggan-unauthorized',
        onCustomerUnauthorized
      );
    };
  }, [handleLogout, handleCustomerLogout]);

  if (checkingAuth) {
    return (
      <div style={{ padding: 40, textAlign: 'center', color: '#596b60' }}>
        Menghubungkan ke server Laundry Ceria...
      </div>
    );
  }

  if (!user && customer) {
    return (
      <CustomerPortalPage
        pelanggan={customer}
        orders={customerOrders}
        services={services}
        toast={toast}
        onRefresh={loadCustomerPortalData}
        onNotify={setToast}
        onPelangganUpdated={setCustomer}
        onLogout={handleCustomerLogout}
      />
    );
  }

  if (!user) {
    return (
      <Routes>
        <Route
          path="/pelanggan/login"
          element={
            <CustomerLoginPage
              key="cust-login"
              onAuthenticated={handleCustomerAuthenticated}
            />
          }
        />
        <Route
          path="/login-pelanggan"
          element={
            <CustomerLoginPage
              key="cust-login-alias"
              onAuthenticated={handleCustomerAuthenticated}
            />
          }
        />
        <Route
          path="/pelanggan/register"
          element={
            <CustomerLoginPage
              key="cust-register"
              registerMode
              onAuthenticated={handleCustomerAuthenticated}
            />
          }
        />
        <Route
          path="/daftar-pelanggan"
          element={
            <CustomerLoginPage
              key="cust-register-alias"
              registerMode
              onAuthenticated={handleCustomerAuthenticated}
            />
          }
        />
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
