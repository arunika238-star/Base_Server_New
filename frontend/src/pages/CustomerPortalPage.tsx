import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  Home,
  LogOut,
  MapPin,
  PackageCheck,
  Phone,
  Plus,
  Printer,
  RefreshCw,
  Search,
  Shirt,
  Sparkles,
  Store,
  Trash2,
  Truck,
  UserCog,
} from 'lucide-react';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import * as authService from '../services/authService';
import type {
  Layanan,
  MetodeLayanan,
  Pelanggan,
  Pesanan,
  StatusCucian,
} from '../types/laundry';
import {
  ambilPesanError,
  DAFTAR_METODE_LAYANAN,
  DAFTAR_STATUS_CUCIAN,
  formatRupiah,
  formatTanggal,
  labelMetodeLayanan,
  labelStatusBayar,
  labelStatusCucian,
} from '../utils/format';

interface CustomerPortalPageProps {
  pelanggan: Pelanggan;
  orders: Pesanan[];
  services: Layanan[];
  toast: string;
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
  onPelangganUpdated: (pelanggan: Pelanggan) => void;
  onLogout: () => void;
}

const STEP_ORDER: StatusCucian[] = [
  'diterima',
  'dicuci',
  'disetrika',
  'siap_diambil',
  'selesai',
];

type FilterTab = 'semua' | 'aktif' | 'siap' | 'selesai';

const JADWAL_PRESETS = [
  'Hari ini, 09:00 - 12:00',
  'Hari ini, 13:00 - 17:00',
  'Hari ini, 18:00 - 20:00',
  'Besok Pagi, 09:00 - 12:00',
  'Besok Siang, 13:00 - 17:00',
];

function getMetodeIcon(metode: MetodeLayanan) {
  if (metode === 'antar_sendiri') return <Store size={15} />;
  if (metode === 'pickup') return <Home size={15} />;
  return <Truck size={15} />;
}

/** Halaman Portal Pelanggan untuk memantau cucian, membuat pesanan baru, Pick Up & Delivery, serta kelola profil. */
export function CustomerPortalPage({
  pelanggan,
  orders,
  services,
  toast,
  onRefresh,
  onNotify,
  onPelangganUpdated,
  onLogout,
}: CustomerPortalPageProps) {
  const [refreshing, setRefreshing] = useState(false);
  const [filterTab, setFilterTab] = useState<FilterTab>('semua');
  const [query, setQuery] = useState('');

  // Modal Buat Pesanan + Pick Up / Delivery
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [layananId, setLayananId] = useState('');
  const [jumlah, setJumlah] = useState('2');
  const [metodeLayanan, setMetodeLayanan] =
    useState<MetodeLayanan>('pickup_delivery');
  const [alamatAntar, setAlamatAntar] = useState(pelanggan.alamat);
  const [jadwalJemput, setJadwalJemput] = useState(JADWAL_PRESETS[0]);
  const [catatan, setCatatan] = useState('');
  const [submittingOrder, setSubmittingOrder] = useState(false);

  // Modal Detail Nota & Cetak Struk
  const [selectedOrder, setSelectedOrder] = useState<Pesanan | null>(null);
  const [cancelingId, setCancelingId] = useState<number | null>(null);

  // Modal Edit Profil Pelanggan
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [editNama, setEditNama] = useState(pelanggan.nama);
  const [editAlamat, setEditAlamat] = useState(pelanggan.alamat);
  const [editPassword, setEditPassword] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  const activeOrders = orders.filter((o) => o.statusCucian !== 'selesai').length;
  const readyOrders = orders.filter((o) => o.statusCucian === 'siap_diambil').length;
  const pickupDeliveryCount = orders.filter(
    (o) => o.metodeLayanan && o.metodeLayanan !== 'antar_sendiri'
  ).length;
  const unpaidTotal = orders
    .filter((o) => o.statusBayar === 'belum')
    .reduce((sum, o) => sum + o.totalHarga, 0);

  const filteredOrders = orders.filter((o) => {
    const matchTab =
      filterTab === 'semua'
        ? true
        : filterTab === 'aktif'
        ? ['diterima', 'dicuci', 'disetrika'].includes(o.statusCucian)
        : filterTab === 'siap'
        ? o.statusCucian === 'siap_diambil'
        : o.statusCucian === 'selesai';
    const matchQuery = `${o.nota} ${o.layanan.nama} ${o.catatan || ''}`
      .toLowerCase()
      .includes(query.toLowerCase());
    return matchTab && matchQuery;
  });

  const selectedService = services.find((s) => String(s.id) === layananId);
  const selectedMetode =
    DAFTAR_METODE_LAYANAN.find((m) => m.value === metodeLayanan) ??
    DAFTAR_METODE_LAYANAN[0];

  const subtotalLayanan = selectedService
    ? Math.round(
        (selectedService.harga * (Number(jumlah) || 0)) /
          selectedService.perJumlah
      )
    : 0;
  const totalEstimasi = subtotalLayanan + selectedMetode.biaya;

  const estimasiSelesaiDate = (() => {
    if (!selectedService) return '';
    const d = new Date();
    d.setDate(d.getDate() + selectedService.estimasiHari);
    return formatTanggal(d.toISOString());
  })();

  const openOrderModal = (preselectedServiceId?: number) => {
    const targetId = preselectedServiceId ?? services[0]?.id;
    const srv = services.find((s) => s.id === targetId) ?? services[0];
    setLayananId(srv ? String(srv.id) : '');
    setJumlah(srv?.satuan === 'pcs' ? '1' : '2');
    setMetodeLayanan('pickup_delivery');
    setAlamatAntar(pelanggan.alamat);
    setJadwalJemput(JADWAL_PRESETS[0]);
    setCatatan('');
    setOrderModalOpen(true);
  };

  const openProfileModal = () => {
    setEditNama(pelanggan.nama);
    setEditAlamat(pelanggan.alamat);
    setEditPassword('');
    setProfileModalOpen(true);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  };

  const handleCreateOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!layananId) {
      onNotify('Pilih jenis layanan terlebih dahulu');
      return;
    }

    setSubmittingOrder(true);
    try {
      const created = await authService.createPesananPelanggan({
        layananId: Number(layananId),
        jumlah: Number(jumlah),
        metodeLayanan,
        alamatAntar:
          metodeLayanan === 'antar_sendiri' ? undefined : alamatAntar.trim(),
        jadwalJemput:
          metodeLayanan === 'antar_sendiri' ? undefined : jadwalJemput.trim(),
        catatan: catatan.trim() || undefined,
      });
      setOrderModalOpen(false);
      onNotify(`Pesanan ${created.nota} berhasil dibuat!`);
      await onRefresh();
    } catch (err) {
      onNotify(ambilPesanError(err, 'Gagal membuat pesanan'));
    } finally {
      setSubmittingOrder(false);
    }
  };

  const handleCancelOrder = async (order: Pesanan) => {
    setCancelingId(order.id);
    try {
      await authService.cancelPesananPelanggan(order.id);
      setSelectedOrder(null);
      onNotify(`Pesanan ${order.nota} dibatalkan`);
      await onRefresh();
    } catch (err) {
      onNotify(ambilPesanError(err, 'Gagal membatalkan pesanan'));
    } finally {
      setCancelingId(null);
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const updated = await authService.updateProfilePelanggan(
        editNama,
        editAlamat,
        editPassword
      );
      onPelangganUpdated(updated);
      setProfileModalOpen(false);
      onNotify('Profil & alamat berhasil diperbarui');
    } catch (err) {
      onNotify(ambilPesanError(err, 'Gagal memperbarui profil'));
    } finally {
      setSavingProfile(false);
    }
  };

  const initials = pelanggan.nama
    ? pelanggan.nama
        .split(' ')
        .slice(0, 2)
        .map((w) => w.charAt(0).toUpperCase())
        .join('')
    : 'P';

  return (
    <div className="customer-portal">
      <header className="portal-topbar">
        <div className="portal-brand">
          <div className="brand-icon">
            <Shirt size={21} />
          </div>
          <div>
            <b>
              Laundry<span>Ceria.</span>
            </b>
            <small>PORTAL PELANGGAN</small>
          </div>
        </div>

        <div className="portal-topbar-actions">
          <Button onClick={() => openOrderModal()}>
            <Plus size={15} /> Buat Pesanan
          </Button>
          <Button variant="secondary" onClick={openProfileModal}>
            <UserCog size={14} /> Profil
          </Button>
          <Button
            variant="secondary"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw size={14} /> {refreshing ? 'Memuat...' : 'Segarkan'}
          </Button>
          <Button variant="secondary" onClick={onLogout}>
            <LogOut size={14} /> Keluar
          </Button>
        </div>
      </header>

      <main className="portal-content">
        <section className="welcome-banner portal-hero">
          <div>
            <div className="banner-label">
              <Sparkles size={13} /> SELAMAT DATANG DI PORTAL PELANGGAN
            </div>
            <h2>
              Halo, {pelanggan.nama} <span>👋</span>
            </h2>
            <div className="portal-meta-chips">
              <span>
                <Phone size={12} /> {pelanggan.telepon}
              </span>
              <span>
                <MapPin size={12} /> {pelanggan.alamat}
              </span>
              <button
                type="button"
                className="portal-chip-action"
                onClick={() => openOrderModal()}
              >
                <Truck size={12} /> Jadwalkan Pick Up / Delivery
              </button>
            </div>
          </div>
          <div className="portal-avatar-badge">{initials}</div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Sedang Diproses</span>
              <div className="stat-icon blue">
                <Clock size={17} />
              </div>
            </div>
            <h2>{activeOrders} Cucian</h2>
            <div className="stat-foot">
              <small>Dari total {orders.length} riwayat pesanan</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Siap Diambil / Antar</span>
              <div className="stat-icon green">
                <PackageCheck size={17} />
              </div>
            </div>
            <h2>{readyOrders} Nota</h2>
            <div className="stat-foot">
              <small>Sudah bersih, wangi &amp; rapi</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Pick Up &amp; Delivery</span>
              <div className="stat-icon purple">
                <Truck size={17} />
              </div>
            </div>
            <h2>{pickupDeliveryCount} Pesanan</h2>
            <div className="stat-foot">
              <small>Menggunakan layanan antar-jemput kurir</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Tagihan Belum Lunas</span>
              <div className="stat-icon orange">
                <CreditCard size={17} />
              </div>
            </div>
            <h2>{formatRupiah(unpaidTotal)}</h2>
            <div className="stat-foot">
              <small>Bayar di kasir atau saat kurir antar</small>
            </div>
          </div>
        </section>

        <section className="portal-grid">
          <div className="panel">
            <div className="panel-head">
              <div>
                <h3>Pesanan Cucian Anda</h3>
                <p>Pantau progres pencucian, jadwal antar-jemput, dan rincian nota</p>
              </div>
              <Button onClick={() => openOrderModal()}>
                <Plus size={14} /> Pesan Baru
              </Button>
            </div>

            <div className="portal-filter-bar">
              <div className="portal-tabs">
                {(
                  [
                    ['semua', 'Semua'],
                    ['aktif', 'Diproses'],
                    ['siap', 'Siap'],
                    ['selesai', 'Selesai'],
                  ] as Array<[FilterTab, string]>
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={`portal-tab ${filterTab === key ? 'active' : ''}`}
                    onClick={() => setFilterTab(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="searchbox portal-search">
                <Search size={15} />
                <input
                  placeholder="Cari nota, layanan, atau catatan..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="portal-empty">
                <Shirt size={30} />
                <b>
                  {orders.length === 0
                    ? 'Belum ada pesanan laundry'
                    : 'Tidak ada pesanan yang cocok'}
                </b>
                <p>
                  {orders.length === 0
                    ? 'Klik "Buat Pesanan" untuk memesan layanan laundry atau menjadwalkan Pick Up kurir ke rumah Anda.'
                    : 'Coba ubah filter status atau kata kunci pencarian.'}
                </p>
              </div>
            ) : (
              <div className="portal-order-list">
                {filteredOrders.map((order) => {
                  const activeStepIdx = STEP_ORDER.indexOf(order.statusCucian);
                  const metode = order.metodeLayanan ?? 'antar_sendiri';
                  return (
                    <article key={order.id} className="portal-order-card">
                      <div className="portal-order-top">
                        <div>
                          <div className="portal-order-id-row">
                            <span className="id-cell">{order.nota}</span>
                            <span className={`metode-pill ${metode}`}>
                              {getMetodeIcon(metode)} {labelMetodeLayanan(metode)}
                            </span>
                          </div>
                          <h4>{order.layanan.nama}</h4>
                          <small>
                            Masuk {formatTanggal(order.tanggalMasuk)} •{' '}
                            {order.jumlah} {order.layanan.satuan}
                            {order.biayaAntar ? ` • Ongkir ${formatRupiah(order.biayaAntar)}` : ''}
                          </small>
                        </div>
                        <div className="portal-order-right">
                          <strong>{formatRupiah(order.totalHarga)}</strong>
                          <div className="portal-order-badges">
                            <StatusBadge
                              label={labelStatusCucian(order.statusCucian)}
                              variant={
                                order.statusCucian === 'selesai'
                                  ? 'success'
                                  : order.statusCucian === 'siap_diambil'
                                  ? 'info'
                                  : 'pending'
                              }
                            />
                            <StatusBadge
                              label={labelStatusBayar(order.statusBayar)}
                              variant={order.statusBayar === 'lunas' ? 'success' : 'danger'}
                            />
                          </div>
                        </div>
                      </div>

                      {metode !== 'antar_sendiri' && (
                        <div className="portal-logistics-strip">
                          <span>
                            <MapPin size={12} /> {order.alamatAntar || pelanggan.alamat}
                          </span>
                          {order.jadwalJemput && (
                            <span>
                              <CalendarClock size={12} /> {order.jadwalJemput}
                            </span>
                          )}
                        </div>
                      )}

                      {order.catatan && (
                        <div className="portal-order-note">
                          <FileText size={12} /> Catatan: {order.catatan}
                        </div>
                      )}

                      <div className="order-stepper">
                        {DAFTAR_STATUS_CUCIAN.map((step, idx) => {
                          const passed = idx <= activeStepIdx;
                          return (
                            <div
                              key={step.value}
                              className={`order-step ${passed ? 'done' : ''}`}
                            >
                              <span className="step-dot" />
                              <small>{step.label}</small>
                            </div>
                          );
                        })}
                      </div>

                      <div className="portal-order-actions">
                        <button
                          type="button"
                          className="portal-link-btn"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <FileText size={13} /> Detail &amp; Struk
                        </button>
                        {order.statusCucian === 'diterima' &&
                          order.statusBayar === 'belum' && (
                            <button
                              type="button"
                              className="portal-link-btn danger"
                              disabled={cancelingId === order.id}
                              onClick={() => handleCancelOrder(order)}
                            >
                              <Trash2 size={13} />{' '}
                              {cancelingId === order.id ? 'Membatalkan...' : 'Batalkan'}
                            </button>
                          )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          <div className="portal-side-col">
            <div className="panel">
              <div className="panel-head">
                <div>
                  <h3>Daftar Layanan &amp; Tarif</h3>
                  <p>Klik Pesan untuk langsung membuat order</p>
                </div>
              </div>

              {services.length === 0 ? (
                <p style={{ fontSize: 11, color: '#8a9990' }}>
                  Data layanan belum tersedia.
                </p>
              ) : (
                services.map((srv, idx) => (
                  <div key={srv.id} className="service-row">
                    <div className={`service-icon s${idx % 4}`}>
                      <Shirt size={16} />
                    </div>
                    <div className="service-name">
                      <b>{srv.nama}</b>
                      <small>Estimasi {srv.estimasiHari} hari</small>
                    </div>
                    <div className="portal-service-cta">
                      <strong>
                        {formatRupiah(srv.harga)}
                        <small>
                          /{srv.perJumlah > 1 ? `${srv.perJumlah} ` : ''}
                          {srv.satuan}
                        </small>
                      </strong>
                      <button
                        type="button"
                        className="mini-order-btn"
                        onClick={() => openOrderModal(srv.id)}
                      >
                        Pesan
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="panel tip-panel" style={{ marginTop: 16 }}>
              <div className="tip-icon">
                <Truck size={18} />
              </div>
              <h3>Layanan Pick Up &amp; Delivery</h3>
              <p>
                Tidak sempat ke outlet? Pilih <b>Pick Up</b> (Rp5.000),{' '}
                <b>Delivery</b> (Rp5.000), atau paket hemat{' '}
                <b>Pick Up + Delivery</b> (Rp8.000) saat membuat pesanan.
              </p>
              <div className="tip-foot">
                Kurir menjemput sesuai slot waktu pilihan Anda.
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Modal Buat Pesanan + Pick Up & Delivery */}
      {orderModalOpen && (
        <Modal
          title="Buat Pesanan Laundry"
          onClose={() => setOrderModalOpen(false)}
        >
          <form onSubmit={handleCreateOrder}>
            <label className="field">
              <span>Pilih Jenis Layanan</span>
              <select
                value={layananId}
                onChange={(e) => {
                  const nextId = e.target.value;
                  setLayananId(nextId);
                  const srv = services.find((s) => String(s.id) === nextId);
                  if (srv?.satuan === 'pcs' && !Number.isInteger(Number(jumlah))) {
                    setJumlah('1');
                  }
                }}
                required
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nama} — {formatRupiah(s.harga)}/
                    {s.perJumlah > 1 ? `${s.perJumlah} ` : ''}
                    {s.satuan} (Est. {s.estimasiHari} hari)
                  </option>
                ))}
              </select>
            </label>

            <Field
              label={`Perkiraan Jumlah (${selectedService?.satuan || 'kg'})`}
              value={jumlah}
              onChange={setJumlah}
              type="number"
              min={selectedService?.satuan === 'pcs' ? '1' : '0.5'}
              step={selectedService?.satuan === 'pcs' ? '1' : '0.5'}
              required
            />

            <div className="field">
              <span>Metode Pick Up &amp; Delivery</span>
              <div className="metode-grid">
                {DAFTAR_METODE_LAYANAN.map((m) => (
                  <button
                    key={m.value}
                    type="button"
                    className={`metode-option ${
                      metodeLayanan === m.value ? 'selected' : ''
                    }`}
                    onClick={() => setMetodeLayanan(m.value)}
                  >
                    <div className="metode-option-head">
                      {getMetodeIcon(m.value)}
                      <b>{m.shortLabel}</b>
                    </div>
                    <small>{m.biaya === 0 ? 'Gratis' : `+${formatRupiah(m.biaya)}`}</small>
                  </button>
                ))}
              </div>
              <p className="metode-desc">{selectedMetode.desc}</p>
            </div>

            {metodeLayanan !== 'antar_sendiri' && (
              <>
                <Field
                  label={
                    metodeLayanan === 'delivery'
                      ? 'Alamat Pengantaran'
                      : 'Alamat Penjemputan / Pengantaran'
                  }
                  value={alamatAntar}
                  onChange={setAlamatAntar}
                  placeholder="Masukkan alamat lengkap"
                  required
                />

                <label className="field">
                  <span>
                    {metodeLayanan === 'delivery'
                      ? 'Preferensi Waktu Antar'
                      : 'Jadwal Penjemputan Kurir'}
                  </span>
                  <select
                    value={jadwalJemput}
                    onChange={(e) => setJadwalJemput(e.target.value)}
                  >
                    {JADWAL_PRESETS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            )}

            <Field
              label="Catatan untuk Outlet / Kurir (opsional)"
              value={catatan}
              onChange={setCatatan}
              placeholder="Contoh: Pisahkan pakaian putih, hubungi via WA saat tiba"
            />

            <div className="order-breakdown">
              <div>
                <span>Subtotal layanan</span>
                <b>{formatRupiah(subtotalLayanan)}</b>
              </div>
              <div>
                <span>Biaya {selectedMetode.shortLabel}</span>
                <b>
                  {selectedMetode.biaya === 0
                    ? 'Gratis'
                    : formatRupiah(selectedMetode.biaya)}
                </b>
              </div>
              <div>
                <span>Estimasi selesai</span>
                <b>{estimasiSelesaiDate || '-'}</b>
              </div>
              <div className="breakdown-total">
                <span>Total estimasi</span>
                <b>{formatRupiah(totalEstimasi)}</b>
              </div>
            </div>

            <Button
              type="submit"
              disabled={submittingOrder || services.length === 0}
            >
              {submittingOrder ? 'Mengirim Pesanan...' : 'Kirim Pesanan'}
            </Button>
          </form>
        </Modal>
      )}

      {/* Modal Detail Nota & Cetak Struk */}
      {selectedOrder && (
        <Modal
          title={`Detail Nota ${selectedOrder.nota}`}
          onClose={() => setSelectedOrder(null)}
        >
          <div className="receipt-box">
            <div className="receipt-head">
              <div>
                <small>LAUNDRY CERIA</small>
                <b>{selectedOrder.nota}</b>
              </div>
              <StatusBadge
                label={labelStatusCucian(selectedOrder.statusCucian)}
                variant={
                  selectedOrder.statusCucian === 'selesai'
                    ? 'success'
                    : selectedOrder.statusCucian === 'siap_diambil'
                    ? 'info'
                    : 'pending'
                }
              />
            </div>

            <div className="receipt-rows">
              <div>
                <span>Pelanggan</span>
                <b>{selectedOrder.pelanggan.nama}</b>
              </div>
              <div>
                <span>Layanan</span>
                <b>
                  {selectedOrder.layanan.nama} ({selectedOrder.jumlah}{' '}
                  {selectedOrder.layanan.satuan})
                </b>
              </div>
              <div>
                <span>Tanggal Masuk</span>
                <b>{formatTanggal(selectedOrder.tanggalMasuk)}</b>
              </div>
              <div>
                <span>Metode</span>
                <b>{labelMetodeLayanan(selectedOrder.metodeLayanan)}</b>
              </div>
              {selectedOrder.alamatAntar && (
                <div>
                  <span>Alamat Antar/Jemput</span>
                  <b>{selectedOrder.alamatAntar}</b>
                </div>
              )}
              {selectedOrder.jadwalJemput && (
                <div>
                  <span>Jadwal Kurir</span>
                  <b>{selectedOrder.jadwalJemput}</b>
                </div>
              )}
              {selectedOrder.catatan && (
                <div>
                  <span>Catatan</span>
                  <b>{selectedOrder.catatan}</b>
                </div>
              )}
              <div>
                <span>Status Pembayaran</span>
                <b>{labelStatusBayar(selectedOrder.statusBayar)}</b>
              </div>
              {Number(selectedOrder.biayaAntar || 0) > 0 && (
                <div>
                  <span>Ongkos Pick Up / Delivery</span>
                  <b>{formatRupiah(selectedOrder.biayaAntar || 0)}</b>
                </div>
              )}
              <div className="receipt-total">
                <span>Total Biaya</span>
                <b>{formatRupiah(selectedOrder.totalHarga)}</b>
              </div>
            </div>

            <div className="receipt-actions">
              <Button variant="secondary" onClick={() => window.print()}>
                <Printer size={15} /> Cetak Struk
              </Button>
              {selectedOrder.statusCucian === 'diterima' &&
                selectedOrder.statusBayar === 'belum' && (
                  <Button
                    variant="secondary"
                    disabled={cancelingId === selectedOrder.id}
                    onClick={() => handleCancelOrder(selectedOrder)}
                  >
                    <Trash2 size={15} /> Batalkan
                  </Button>
                )}
            </div>
          </div>
        </Modal>
      )}

      {/* Modal Edit Profil & Alamat Pelanggan */}
      {profileModalOpen && (
        <Modal
          title="Profil & Alamat Pelanggan"
          onClose={() => setProfileModalOpen(false)}
        >
          <form onSubmit={handleSaveProfile}>
            <Field
              label="Nama Lengkap"
              value={editNama}
              onChange={setEditNama}
              required
            />
            <Field
              label="Alamat Default (untuk Pick Up / Delivery)"
              value={editAlamat}
              onChange={setEditAlamat}
              required
            />
            <Field
              label="Kata Sandi Baru (kosongkan jika tidak diganti)"
              value={editPassword}
              onChange={setEditPassword}
              type="password"
              placeholder="Minimal 6 karakter"
            />
            <Button type="submit" disabled={savingProfile}>
              {savingProfile ? 'Menyimpan...' : 'Simpan Perubahan'}
            </Button>
          </form>
        </Modal>
      )}

      {toast && (
        <div className="toast">
          <CheckCircle2 size={18} />
          {toast}
        </div>
      )}
    </div>
  );
}
