import { useState } from 'react';
import type { ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  ChartNoAxesCombined,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  MoreHorizontal,
  Shirt,
  Sparkles,
  UserRound,
  Users,
  Workflow,
  X,
} from 'lucide-react';
import type { Staf } from '../types/laundry';

interface LayoutProps {
  user: Staf;
  activeOrderCount: number;
  toast: string;
  onNotify: (msg: string) => void;
  onLogout: () => void;
  children: ReactNode;
}

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/', Icon: LayoutDashboard },
  { label: 'Pelanggan', path: '/pelanggan', Icon: Users },
  { label: 'Layanan', path: '/layanan', Icon: Shirt },
  { label: 'Pesanan', path: '/pesanan', Icon: ClipboardList },
  { label: 'Pembayaran', path: '/pembayaran', Icon: CreditCard },
  { label: 'Proses Laundry', path: '/proses', Icon: Workflow },
  { label: 'Laporan', path: '/laporan', Icon: ChartNoAxesCombined },
  { label: 'Profil', path: '/profil', Icon: UserRound },
];

/** Kerangka utama aplikasi (Sidebar navigasi, Topbar, konten halaman, dan Toast). */
export function Layout({
  user,
  activeOrderCount,
  toast,
  onNotify,
  onLogout,
  children,
}: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const currentTitle =
    NAV_ITEMS.find((item) => item.path === location.pathname)?.label || 'Dashboard';

  const todayLabel = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const initialAvatar = user.nama ? user.nama.charAt(0).toUpperCase() : 'A';

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'show' : ''}`}>
        <div className="brand">
          <div className="brand-icon">
            <Shirt size={23} />
          </div>
          <div>
            <b>
              Laundry<span>Ceria.</span>
            </b>
            <small>ADMIN PANEL</small>
          </div>
          <button
            type="button"
            className="close-mobile"
            onClick={() => setMobileOpen(false)}
          >
            <X />
          </button>
        </div>

        <div className="workspace">
          <div className="avatar">LC</div>
          <div>
            <b>Laundry Ceria</b>
            <small>Server SQLite Terhubung</small>
          </div>
          <MoreHorizontal size={18} />
        </div>

        <p className="nav-caption">MENU UTAMA</p>
        <nav>
          {NAV_ITEMS.map(({ label, path, Icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              <Icon size={18} />
              <span>{label}</span>
              {path === '/pesanan' && activeOrderCount > 0 && (
                <em>{activeOrderCount}</em>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <Sparkles size={18} />
            <b>Butuh bantuan?</b>
            <p>Hubungi tim dukungan kami jika ada kendala.</p>
            <button
              type="button"
              onClick={() => onNotify('Tim dukungan akan segera membantu')}
            >
              Hubungi kami <ArrowUpRight size={14} />
            </button>
          </div>
          <button type="button" className="logout" onClick={onLogout}>
            <LogOut size={18} /> Keluar akun
          </button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button
            type="button"
            className="mobile-menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu />
          </button>
          <div className="crumb">
            Halaman <ChevronRight size={14} />
            <b>{currentTitle}</b>
          </div>
          <div className="top-actions">
            <div className="date-chip">
              <CalendarDays size={16} /> {todayLabel}
            </div>
            <button
              type="button"
              className="icon-btn"
              onClick={() => onNotify('Tidak ada notifikasi baru')}
            >
              <Bell size={18} />
              <i />
            </button>
            <div className="profile-mini">
              <div className="user-avatar">{initialAvatar}</div>
              <div>
                <b>{user.nama}</b>
                <small>{user.role === 'owner' ? 'Owner' : 'Staf Kasir'}</small>
              </div>
            </div>
          </div>
        </header>

        <div className="content">{children}</div>
      </main>

      {toast && (
        <div className="toast">
          <CheckCircle2 size={18} />
          {toast}
        </div>
      )}
    </div>
  );
}
