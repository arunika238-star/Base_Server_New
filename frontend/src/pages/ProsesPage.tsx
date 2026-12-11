import { CheckCircle2 } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import * as pesananService from '../services/pesananService';
import type { Pesanan, StatusCucian } from '../types/laundry';
import {
  ambilPesanError,
  DAFTAR_STATUS_CUCIAN,
  formatTanggal,
} from '../utils/format';

interface ProsesPageProps {
  orders: Pesanan[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
}

/** Papan proses pengerjaan laundry berdasarkan tahapan status di SQLite. */
export function ProsesPage({ orders, onRefresh, onNotify }: ProsesPageProps) {
  const boardStages = DAFTAR_STATUS_CUCIAN.slice(0, 4);

  const handleStageChange = async (order: Pesanan, nextStatus: StatusCucian) => {
    try {
      await pesananService.updateStatusPesanan(order.id, {
        statusCucian: nextStatus,
      });
      onNotify(`Status ${order.nota} diperbarui`);
      await onRefresh();
    } catch (err) {
      onNotify(ambilPesanError(err, 'Gagal memperbarui status cucian'));
    }
  };

  return (
    <>
      <PageHead
        eyebrow="OPERASIONAL"
        title="Proses Pengerjaan"
        desc="Perbarui tahapan pengerjaan agar setiap cucian selesai tepat waktu."
      />

      <div className="process-board">
        {boardStages.map((stage, index) => {
          const items = orders.filter((o) => o.statusCucian === stage.value);
          return (
            <div className="process-column" key={stage.value}>
              <div className="column-head">
                <span className={`stage-dot stage${index}`} />
                <b>{stage.label}</b>
                <em>{items.length}</em>
              </div>

              {items.map((order) => (
                <div className="process-card" key={order.id}>
                  <div className="process-id">{order.nota}</div>
                  <h4>{order.pelanggan.nama}</h4>
                  <p>
                    {order.layanan.nama} · {order.jumlah}{' '}
                    {order.layanan.satuan}
                  </p>
                  <div className="process-card-foot">
                    <small>{formatTanggal(order.tanggalMasuk)}</small>
                    <select
                      value={order.statusCucian}
                      onChange={(e) =>
                        handleStageChange(
                          order,
                          e.target.value as StatusCucian
                        )
                      }
                    >
                      {DAFTAR_STATUS_CUCIAN.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <div className="panel process-note">
        <CheckCircle2 size={18} />
        <span>
          Pilih status pada kartu untuk memperbarui progres pengerjaan cucian
          langsung ke database SQLite.
        </span>
      </div>
    </>
  );
}
