import { Trash2 } from 'lucide-react';
import type { Pesanan } from '../types/laundry';
import {
  formatRupiah,
  formatTanggal,
  labelMetodeLayanan,
  labelStatusBayar,
  labelStatusCucian,
} from '../utils/format';
import { StatusBadge } from './StatusBadge';

interface OrderTableProps {
  orders: Pesanan[];
  onDelete?: (id: number) => void;
  showDetails?: boolean;
}

/** Tabel daftar pesanan laundry yang dipakai di Dashboard dan halaman Pesanan. */
export function OrderTable({ orders, onDelete, showDetails = false }: OrderTableProps) {
  if (orders.length === 0) {
    return (
      <p style={{ color: '#89978f', fontSize: 12, padding: '12px 0' }}>
        Belum ada pesanan yang sesuai.
      </p>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>NOTA</th>
            <th>PELANGGAN</th>
            {showDetails && <th>JUMLAH</th>}
            {showDetails && <th>TANGGAL</th>}
            <th>TOTAL</th>
            {showDetails && <th>BAYAR</th>}
            <th>STATUS</th>
            {onDelete && <th>AKSI</th>}
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td className="id-cell">{order.nota}</td>
              <td>
                <b>{order.pelanggan.nama}</b>
                <small>
                  {order.layanan.nama}
                  {showDetails &&
                  order.metodeLayanan &&
                  order.metodeLayanan !== 'antar_sendiri'
                    ? ` · ${labelMetodeLayanan(order.metodeLayanan)}`
                    : ''}
                </small>
              </td>
              {showDetails && (
                <td>
                  {order.jumlah} {order.layanan.satuan}
                </td>
              )}
              {showDetails && <td>{formatTanggal(order.tanggalMasuk)}</td>}
              <td>{formatRupiah(order.totalHarga)}</td>
              {showDetails && (
                <td>
                  <StatusBadge label={labelStatusBayar(order.statusBayar)} />
                </td>
              )}
              <td>
                <StatusBadge label={labelStatusCucian(order.statusCucian)} />
              </td>
              {onDelete && (
                <td>
                  <button
                    type="button"
                    className="table-action"
                    title="Hapus pesanan"
                    onClick={() => onDelete(order.id)}
                  >
                    <Trash2 size={15} />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
