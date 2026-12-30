import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  MapPin,
  Phone,
  Search,
  Shirt,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import { Button } from '../components/Button';
import { StatusBadge } from '../components/StatusBadge';
import * as authService from '../services/authService';
import type { LacakNotaResult, Pelanggan } from '../types/laundry';
import {
  ambilPesanError,
  formatRupiah,
  formatTanggal,
  labelStatusBayar,
  labelStatusCucian,
} from '../utils/format';

interface CustomerLoginPageProps {
  registerMode?: boolean;
  onAuthenticated: (pelanggan: Pelanggan) => void;
}

/** Halaman Login dan Registrasi/Aktivasi khusus Pelanggan Laundry Ceria. */
export function CustomerLoginPage({
  registerMode = false,
  onAuthenticated,
}: CustomerLoginPageProps) {
  const [nama, setNama] = useState('');
  const [telepon, setTelepon] = useState(registerMode ? '' : '081234567890');
  const [alamat, setAlamat] = useState('');
  const [password, setPassword] = useState(registerMode ? '' : 'pelanggan123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // State untuk modal lacak nota cepat tanpa login
  const [showTrackModal, setShowTrackModal] = useState(false);
  const [notaInput, setNotaInput] = useState('');
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackError, setTrackError] = useState('');
  const [trackResult, setTrackResult] = useState<LacakNotaResult | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = registerMode
        ? await authService.registerPelanggan(nama, telepon, alamat, password)
        : await authService.loginPelanggan(telepon, password);
      onAuthenticated(result.pelanggan);
    } catch (err) {
      setError(ambilPesanError(err, 'Gagal memproses login pelanggan'));
    } finally {
      setLoading(false);
    }
  };

  const handleTrackNota = async (e: FormEvent) => {
    e.preventDefault();
    if (!notaInput.trim()) return;
    setTrackError('');
    setTrackResult(null);
    setTrackLoading(true);
    try {
      const data = await authService.lacakNota(notaInput);
      setTrackResult(data);
    } catch (err) {
      setTrackError(ambilPesanError(err, 'Nota tidak ditemukan'));
    } finally {
      setTrackLoading(false);
    }
  };

  return (
    <div className="auth-screen">
      <div className="auth-visual customer-visual">
        <div className="auth-brand">
          <div className="brand-icon">
            <Shirt />
          </div>
          <b>
            Laundry<span>Ceria.</span>
          </b>
        </div>

        <div className="auth-message">
          <span>PORTAL PELANGGAN</span>
          <h1>
            Pantau cucian Anda lebih <em>mudah &amp; tenang.</em>
          </h1>
          <p>
            Masuk dengan nomor HP terdaftar untuk melihat progres pencucian,
            estimasi selesai, dan riwayat pembayaran secara langsung.
          </p>
          <div className="auth-feature">
            <CheckCircle2 /> Cek status cucian real-time dari rumah
          </div>
          <div className="auth-feature">
            <CheckCircle2 /> Riwayat nota &amp; tagihan tersimpan rapi
          </div>
          <div className="auth-feature">
            <CheckCircle2 /> Estimasi tanggal selesai transparan &amp; akurat
          </div>
        </div>

        <div className="auth-visual-bottom">
          © 2026 Laundry Ceria. Bersih, Wangi, dan Tepat Waktu.
        </div>
      </div>

      <div className="auth-form-side">
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-mobile-logo">
            <div className="brand-icon">
              <Shirt />
            </div>
            <b>
              Laundry<span>Ceria.</span>
            </b>
          </div>

          <div className="role-switcher" role="tablist" aria-label="Pilih jenis akun">
            <Link to="/pelanggan/login" className="role-tab active">
              <UserRound size={14} /> Pelanggan
            </Link>
            <Link to="/login" className="role-tab">
              <Sparkles size={14} /> Staf / Kasir
            </Link>
          </div>

          <div className="eyebrow">
            {registerMode ? 'AKTIVASI AKUN PELANGGAN' : 'PORTAL PELANGGAN'}
          </div>
          <h2>{registerMode ? 'Daftar akun pelanggan' : 'Masuk sebagai pelanggan'}</h2>
          <p>
            {registerMode
              ? 'Daftarkan nomor HP Anda untuk mulai memantau pesanan laundry.'
              : 'Gunakan nomor HP dan kata sandi untuk melihat status cucian Anda.'}
          </p>

          {registerMode && (
            <label className="field">
              <span>Nama lengkap</span>
              <div className="input-with-icon">
                <UserRound size={15} className="input-icon" />
                <input
                  type="text"
                  value={nama}
                  placeholder="Contoh: Budi Santoso"
                  required
                  onChange={(e) => setNama(e.target.value)}
                />
              </div>
            </label>
          )}

          <label className="field">
            <span>Nomor WhatsApp / HP</span>
            <div className="input-with-icon">
              <Phone size={15} className="input-icon" />
              <input
                type="tel"
                value={telepon}
                placeholder="Contoh: 081234567890"
                required
                onChange={(e) => setTelepon(e.target.value)}
              />
            </div>
          </label>

          {registerMode && (
            <label className="field">
              <span>Alamat lengkap</span>
              <div className="input-with-icon">
                <MapPin size={15} className="input-icon" />
                <input
                  type="text"
                  value={alamat}
                  placeholder="Contoh: Jl. Merdeka No. 10"
                  required
                  onChange={(e) => setAlamat(e.target.value)}
                />
              </div>
            </label>
          )}

          <label className="field">
            <span>Kata sandi</span>
            <div className="input-with-icon">
              <Lock size={15} className="input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                placeholder="Minimal 6 karakter"
                required
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="toggle-password"
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </label>

          {error && <div className="auth-error-box">{error}</div>}

          <Button type="submit" disabled={loading}>
            {loading
              ? 'Memproses...'
              : registerMode
              ? 'Daftar & Masuk Portal'
              : 'Masuk Portal Pelanggan'}{' '}
            <ChevronRight size={17} />
          </Button>

          {!registerMode && (
            <button
              type="button"
              className="track-quick-btn"
              onClick={() => {
                setTrackError('');
                setTrackResult(null);
                setShowTrackModal(true);
              }}
            >
              <Search size={14} /> Cek status nota tanpa login
            </button>
          )}

          <div className="auth-switch">
            {registerMode ? 'Sudah punya akun pelanggan?' : 'Belum punya kata sandi?'}{' '}
            <Link to={registerMode ? '/pelanggan/login' : '/pelanggan/register'}>
              {registerMode ? 'Masuk di sini' : 'Daftar / Aktivasi akun'}
            </Link>
          </div>

          {!registerMode && (
            <div className="demo-hint">
              Akun demo pelanggan: HP <b>081234567890</b> / kata sandi{' '}
              <b>pelanggan123</b>
            </div>
          )}
        </form>
      </div>

      {showTrackModal && (
        <div
          className="modal-backdrop"
          onClick={() => setShowTrackModal(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>Lacak Status Nota</h3>
              <button
                type="button"
                aria-label="Tutup"
                onClick={() => setShowTrackModal(false)}
              >
                <X size={17} />
              </button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleTrackNota} className="track-modal-form">
                <label className="field">
                  <span>Nomor Nota Cucian</span>
                  <div className="input-with-icon">
                    <Search size={15} className="input-icon" />
                    <input
                      type="text"
                      value={notaInput}
                      placeholder="Contoh: CL-0001"
                      required
                      onChange={(e) => setNotaInput(e.target.value)}
                    />
                  </div>
                </label>
                <Button type="submit" disabled={trackLoading}>
                  {trackLoading ? 'Mencari...' : 'Lacak Nota'}
                </Button>
              </form>

              {trackError && <div className="auth-error-box">{trackError}</div>}

              {trackResult && (
                <div className="track-result-card">
                  <div className="track-result-head">
                    <div>
                      <small>NOMOR NOTA</small>
                      <b>{trackResult.nota}</b>
                    </div>
                    <StatusBadge
                      label={labelStatusCucian(trackResult.statusCucian)}
                      variant={
                        trackResult.statusCucian === 'selesai'
                          ? 'success'
                          : trackResult.statusCucian === 'siap_diambil'
                          ? 'info'
                          : 'pending'
                      }
                    />
                  </div>
                  <div className="track-result-grid">
                    <div>
                      <small>Layanan</small>
                      <b>
                        {trackResult.layanan} ({trackResult.jumlah}{' '}
                        {trackResult.satuan})
                      </b>
                    </div>
                    <div>
                      <small>Total Biaya</small>
                      <b>{formatRupiah(trackResult.totalHarga)}</b>
                    </div>
                    <div>
                      <small>Pembayaran</small>
                      <b>{labelStatusBayar(trackResult.statusBayar)}</b>
                    </div>
                    <div>
                      <small>Estimasi Selesai</small>
                      <b>{formatTanggal(trackResult.estimasiSelesai)}</b>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
