import {
  CheckCircle2,
  ClipboardList,
  Download,
  Users,
  Wallet,
} from 'lucide-react';
import { Button } from '../components/Button';
import { PageHead } from '../components/PageHead';
import { StatCard } from '../components/StatCard';
import type { DashboardSummary, Pesanan } from '../types/laundry';
import { formatRupiah } from '../utils/format';

interface LaporanPageProps {
  orders: Pesanan[];
  summary: DashboardSummary | null;
}

const BULAN_LABELS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

/** Halaman Laporan & Pendapatan berdasarkan ringkasan transaksi di SQLite. */
export function LaporanPage({ orders, summary }: LaporanPageProps) {
  const paidOrders = orders.filter((o) => o.statusBayar === 'lunas');
  const income =
    summary?.totalPendapatan ??
    paidOrders.reduce((sum, o) => sum + o.totalHarga, 0);
  const unpaidTotal =
    summary?.totalBelumBayar ??
    orders
      .filter((o) => o.statusBayar !== 'lunas')
      .reduce((sum, o) => sum + o.totalHarga, 0);
  const completedCount =
    summary?.pesananSelesai ??
    orders.filter((o) => o.statusCucian === 'selesai').length;
  const averageOrder = paidOrders.length
    ? Math.round(income / paidOrders.length)
    : 0;

  // Tentukan tahun aktif dari data pendapatan bulanan terbaru (fallback ke tahun berjalan)
  const years = summary?.pendapatanBulanan
    .map((m) => m.bulan.slice(0, 4))
    .filter((y) => /^\d{4}$/.test(y));
  const sortedYears = years ? [...years].sort() : [];
  const tahunLaporan =
    sortedYears.length > 0
      ? sortedYears[sortedYears.length - 1]
      : String(new Date().getFullYear());

  // Hitung total pendapatan lunas per bulan (1..12) pada tahun aktif untuk grafik batang
  const monthlyTotals = Array.from({ length: 12 }, (_, idx) => {
    const monthNum = String(idx + 1).padStart(2, '0');
    const matched = summary?.pendapatanBulanan.filter(
      (m) => m.bulan === `${tahunLaporan}-${monthNum}`
    );
    return matched?.reduce((s, item) => s + item.total, 0) ?? 0;
  });
  const maxMonthly = Math.max(...monthlyTotals, 100000);

  return (
    <>
      <PageHead
        eyebrow="ANALISIS BISNIS"
        title="Laporan & Pendapatan"
        desc="Pantau performa transaksi dan pendapatan Laundry Ceria."
        action={
          <Button variant="secondary" onClick={() => window.print()}>
            <Download size={16} /> Ekspor Laporan
          </Button>
        }
      />

      <div className="stats-grid">
        <StatCard
          icon={Wallet}
          label="Total Pendapatan"
          value={formatRupiah(income)}
          change="Lunas"
          note="tercatat di SQLite"
          color="green"
        />
        <StatCard
          icon={ClipboardList}
          label="Total Pesanan"
          value={orders.length}
          change="Semua"
          note="transaksi masuk"
          color="blue"
        />
        <StatCard
          icon={CheckCircle2}
          label="Transaksi Lunas"
          value={paidOrders.length}
          change="Terbayar"
          note="pesanan lunas"
          color="orange"
        />
        <StatCard
          icon={Users}
          label="Rata-rata Transaksi"
          value={formatRupiah(averageOrder)}
          change="Rata-rata"
          note="per pesanan lunas"
          color="purple"
        />
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Grafik Pendapatan</h3>
              <p>Tren pendapatan lunas per bulan</p>
            </div>
            <span className="soft-count">{tahunLaporan}</span>
          </div>
          <div className="chart">
            <div className="y-labels">
              <span>{Math.round(maxMonthly / 1000)}k</span>
              <span>{Math.round((maxMonthly * 0.75) / 1000)}k</span>
              <span>{Math.round((maxMonthly * 0.5) / 1000)}k</span>
              <span>{Math.round((maxMonthly * 0.25) / 1000)}k</span>
              <span>0</span>
            </div>
            <div className="bars">
              {monthlyTotals.map((total, idx) => {
                const heightPct = total
                  ? Math.max(8, Math.round((total / maxMonthly) * 100))
                  : 4;
                return (
                  <div className="bar-group" key={BULAN_LABELS[idx]}>
                    <div
                      className="bar"
                      style={{ height: `${heightPct}%` }}
                      title={`${BULAN_LABELS[idx]}: ${formatRupiah(total)}`}
                    />
                    <small>{BULAN_LABELS[idx]}</small>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Ringkasan</h3>
              <p>Performa transaksi</p>
            </div>
          </div>
          <div className="report-summary">
            <span>Pendapatan diterima</span>
            <b>{formatRupiah(income)}</b>
            <small>Akumulasi pembayaran lunas</small>
          </div>
          <div className="report-summary">
            <span>Belum dibayar</span>
            <b>{formatRupiah(unpaidTotal)}</b>
            <small>Menunggu konfirmasi pembayaran</small>
          </div>
          <div className="report-summary">
            <span>Pesanan selesai</span>
            <b>{completedCount}</b>
            <small>Dari total {orders.length} pesanan</small>
          </div>
        </section>
      </div>
    </>
  );
}
