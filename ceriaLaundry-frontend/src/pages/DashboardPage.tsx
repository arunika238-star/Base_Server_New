import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Clock3,
  PackageCheck,
  Plus,
  Shirt,
  Users,
  Wallet,
} from 'lucide-react';
import { Button } from '../components/Button';
import { OrderTable } from '../components/OrderTable';
import { PageHead } from '../components/PageHead';
import { StatCard } from '../components/StatCard';
import type { Layanan, Pelanggan, Pesanan, Staf } from '../types/laundry';
import { formatRupiah, formatTanggal, labelStatusCucian } from '../utils/format';

interface DashboardPageProps {
  user: Staf;
  orders: Pesanan[];
  customers: Pelanggan[];
  services: Layanan[];
  onCreateOrder: () => void;
}

/** Halaman ringkasan operasional Laundry Ceria dari data server SQLite. */
export function DashboardPage({
  user,
  orders,
  customers,
  services,
  onCreateOrder,
}: DashboardPageProps) {
  const totalPendapatan = orders
    .filter((o) => o.statusBayar === 'lunas')
    .reduce((sum, o) => sum + o.totalHarga, 0);
  const perluDiproses = orders.filter((o) => o.statusCucian !== 'selesai').length;

  return (
    <>
      <PageHead
        eyebrow="OVERVIEW"
        title="Dashboard"
        desc={`Selamat datang kembali, ${user.nama}! Berikut ringkasan aktivitas Laundry Ceria hari ini.`}
        action={
          <Button onClick={onCreateOrder}>
            <Plus size={17} /> Buat Pesanan
          </Button>
        }
      />

      <div className="stats-grid">
        <StatCard
          icon={ClipboardList}
          label="Total Pesanan"
          value={orders.length}
          change="Aktif"
          note="tercatat di SQLite"
          color="green"
        />
        <StatCard
          icon={Users}
          label="Total Pelanggan"
          value={customers.length}
          change="Terdaftar"
          note="pelanggan aktif"
          color="blue"
        />
        <StatCard
          icon={Wallet}
          label="Pendapatan Lunas"
          value={formatRupiah(totalPendapatan)}
          change="Lunas"
          note="akumulasi pembayaran"
          color="orange"
        />
        <StatCard
          icon={Clock3}
          label="Perlu Diproses"
          value={perluDiproses}
          change="Berjalan"
          note="belum selesai"
          color="purple"
        />
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Pesanan Terbaru</h3>
              <p>Pantau pesanan laundry terkini</p>
            </div>
            <Link to="/pesanan">
              Lihat semua <ArrowUpRight size={14} />
            </Link>
          </div>
          <OrderTable orders={orders.slice(0, 5)} />
        </section>

        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Ringkasan Layanan</h3>
              <p>Layanan yang tersedia</p>
            </div>
            <span className="soft-count">{services.length} layanan</span>
          </div>
          {services.slice(0, 5).map((service, index) => (
            <div className="service-row" key={service.id}>
              <div className={`service-icon s${index % 4}`}>
                <Shirt size={17} />
              </div>
              <div className="service-name">
                <b>{service.nama}</b>
                <small>Estimasi {service.estimasiHari} hari</small>
              </div>
              <strong>
                {formatRupiah(service.harga)}
                <small>
                  /{service.perJumlah > 1 ? `${service.perJumlah} ` : ''}
                  {service.satuan}
                </small>
              </strong>
            </div>
          ))}
        </section>
      </div>

      <div className="bottom-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Aktivitas Pesanan Terbaru</h3>
              <p>Update operasional dari database</p>
            </div>
            <span className="live-dot">Live</span>
          </div>
          {orders.slice(0, 3).map((order) => (
            <div className="activity" key={order.id}>
              <span
                className={`activity-icon ${
                  order.statusBayar === 'lunas' ? 'green-bg' : 'blue-bg'
                }`}
              >
                {order.statusBayar === 'lunas' ? (
                  <CheckCircle2 />
                ) : (
                  <PackageCheck />
                )}
              </span>
              <div>
                <b>
                  {order.nota} · {labelStatusCucian(order.statusCucian)}
                </b>
                <p>
                  {order.pelanggan.nama} · {order.layanan.nama} (
                  {formatRupiah(order.totalHarga)})
                </p>
                <small>{formatTanggal(order.tanggalMasuk)}</small>
              </div>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
