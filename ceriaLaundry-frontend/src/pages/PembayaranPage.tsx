import { CheckCircle2, Clock3, Wallet } from 'lucide-react';
import { Button } from '../components/Button';
import { PageHead } from '../components/PageHead';
import { StatCard } from '../components/StatCard';
import { StatusBadge } from '../components/StatusBadge';
import * as pesananService from '../services/pesananService';
import type { Pesanan } from '../types/laundry';
import {
  ambilPesanError,
  formatRupiah,
  formatTanggal,
  labelStatusBayar,
} from '../utils/format';

interface PembayaranPageProps {
  orders: Pesanan[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
}

/** Halaman pemantauan dan konfirmasi status pembayaran pesanan. */
export function PembayaranPage({
  orders,
  onRefresh,
  onNotify,
}: PembayaranPageProps) {
  const unpaid = orders.filter((o) => o.statusBayar !== 'lunas');
  const paidCount = orders.filter((o) => o.statusBayar === 'lunas').length;

  const handleConfirmPaid = async (order: Pesanan) => {
    try {
      await pesananService.updateStatusPesanan(order.id, { statusBayar: 'lunas' });
      onNotify(`Pembayaran ${order.nota} dikonfirmasi lunas`);
      await onRefresh();
    } catch (err) {
      onNotify(ambilPesanError(err, 'Gagal memperbarui pembayaran'));
    }
  };

  return (
    <>
      <PageHead
        eyebrow="KEUANGAN"
        title="Pembayaran"
        desc="Pantau pembayaran masuk dan konfirmasi transaksi pelanggan."
      />

      <div className="stats-grid compact">
        <StatCard
          icon={Wallet}
          label="Total Transaksi"
          value={orders.length}
          change="Semua"
          note="pesanan tercatat"
          color="green"
        />
        <StatCard
          icon={Clock3}
          label="Menunggu Pembayaran"
          value={unpaid.length}
          change="Perlu dicek"
          note="transaksi belum lunas"
          color="orange"
        />
        <StatCard
          icon={CheckCircle2}
          label="Pembayaran Diterima"
          value={paidCount}
          change="Lunas"
          note="transaksi selesai bayar"
          color="blue"
        />
      </div>

      <div className="panel">
        <div className="panel-head">
          <div>
            <h3>Daftar Pembayaran</h3>
            <p>Konfirmasi pembayaran yang telah diterima</p>
          </div>
          <span className="soft-count">{unpaid.length} perlu tindakan</span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>NOTA</th>
                <th>PELANGGAN</th>
                <th>TANGGAL</th>
                <th>JUMLAH</th>
                <th>STATUS</th>
                <th>AKSI</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="id-cell">{order.nota}</td>
                  <td>
                    <b>{order.pelanggan.nama}</b>
                    <small>{order.layanan.nama}</small>
                  </td>
                  <td>{formatTanggal(order.tanggalMasuk)}</td>
                  <td>
                    <b>{formatRupiah(order.totalHarga)}</b>
                  </td>
                  <td>
                    <StatusBadge label={labelStatusBayar(order.statusBayar)} />
                  </td>
                  <td>
                    {order.statusBayar !== 'lunas' && (
                      <Button onClick={() => handleConfirmPaid(order)}>
                        Konfirmasi Lunas
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
