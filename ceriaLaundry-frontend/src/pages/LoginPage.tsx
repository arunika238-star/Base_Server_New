import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Shirt, Sparkles, UserRound } from 'lucide-react';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import * as authService from '../services/authService';
import type { Staf } from '../types/laundry';
import { ambilPesanError } from '../utils/format';

interface LoginPageProps {
  registerMode?: boolean;
  onAuthenticated: (staf: Staf) => void;
}

/** Halaman Login dan Registrasi yang terhubung ke API autentikasi SQLite. */
export function LoginPage({ registerMode = false, onAuthenticated }: LoginPageProps) {
  const [nama, setNama] = useState('');
  const [username, setUsername] = useState(registerMode ? '' : 'admin');
  const [password, setPassword] = useState(registerMode ? '' : 'admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = registerMode
        ? await authService.register(nama, username, password)
        : await authService.login(username, password);
      onAuthenticated(result.staf);
    } catch (err) {
      setError(ambilPesanError(err, 'Gagal memproses autentikasi'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-screen">
      <div className="auth-visual">
        <div className="auth-brand">
          <div className="brand-icon">
            <Shirt />
          </div>
          <b>
            Laundry<span>Ceria.</span>
          </b>
        </div>
        <div className="auth-message">
          <span>LAUNDRY MANAGEMENT SYSTEM</span>
          <h1>
            Urus laundry jadi lebih <em>mudah &amp; ceria.</em>
          </h1>
          <p>
            Satu tempat untuk mengelola pelanggan, layanan, pesanan, dan
            operasional laundry secara terpusat di SQLite.
          </p>
          <div className="auth-feature">
            <CheckCircle2 /> Semua operasional tersimpan permanen di server
          </div>
          <div className="auth-feature">
            <CheckCircle2 /> Pantau pesanan dan pembayaran secara real-time
          </div>
        </div>
        <div className="auth-visual-bottom">
          © 2026 Laundry Ceria. Melayani dengan sepenuh hati.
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
            <Link to="/pelanggan/login" className="role-tab">
              <UserRound size={14} /> Pelanggan
            </Link>
            <Link to="/login" className="role-tab active">
              <Sparkles size={14} /> Staf / Kasir
            </Link>
          </div>

          <div className="eyebrow">
            {registerMode ? 'MULAI BERSAMA KAMI' : 'SELAMAT DATANG KEMBALI'}
          </div>
          <h2>{registerMode ? 'Buat akun baru' : 'Masuk ke akun'}</h2>
          <p>
            {registerMode
              ? 'Daftarkan akun administrator Laundry Ceria.'
              : 'Masukkan username dan password staf untuk melanjutkan.'}
          </p>

          {registerMode && (
            <Field
              label="Nama lengkap"
              value={nama}
              onChange={setNama}
              placeholder="Contoh: Siti Rahmawati"
              required
            />
          )}

          <Field
            label="Username"
            value={username}
            onChange={setUsername}
            placeholder="Contoh: admin"
            required
          />

          <Field
            label="Kata sandi"
            value={password}
            onChange={setPassword}
            type="password"
            placeholder="Minimal 6 karakter"
            required
          />

          {error && (
            <p style={{ color: '#d25d5d', fontSize: 11, margin: '4px 0 10px' }}>
              {error}
            </p>
          )}

          <Button type="submit" disabled={loading}>
            {loading
              ? 'Memproses...'
              : registerMode
              ? 'Daftar Sekarang'
              : 'Masuk Dashboard'}{' '}
            <ChevronRight size={17} />
          </Button>

          <div className="auth-switch">
            {registerMode ? 'Sudah punya akun?' : 'Belum punya akun?'}{' '}
            <Link to={registerMode ? '/login' : '/register'}>
              {registerMode ? 'Masuk' : 'Daftar sekarang'}
            </Link>
          </div>

          {!registerMode && (
            <div className="demo-hint">
              Akun default server: username <b>admin</b> / password <b>admin123</b>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
