import { useState } from 'react';
import type { FormEvent } from 'react';
import { Filter, Plus, Search } from 'lucide-react';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { Modal } from '../components/Modal';
import { OrderTable } from '../components/OrderTable';
import { PageHead } from '../components/PageHead';
import * as pesananService from '../services/pesananService';
import type {
  Layanan,
  Pelanggan,
  Pesanan,
  StatusBayar,
  StatusCucian,
} from '../types/laundry';
import {
  ambilPesanError,
  DAFTAR_STATUS_CUCIAN,
  formatRupiah,
} from '../utils/format';

interface PesananPageProps {
  orders: Pesanan[];
  customers: Pelanggan[];
  services: Layanan[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
}

/** Halaman daftar dan pembuatan Pesanan Laundry yang terhubung ke SQLite. */
export function PesananPage({
  orders,
  customers,
  services,
  onRefresh,
  onNotify,
}: PesananPageProps) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'semua' | StatusCucian>('semua');
  const [modalOpen, setModalOpen] = useState(false);

  const [pelangganId, setPelangganId] = useState<string>('');
  const [layananId, setLayananId] = useState<string>('');
  const [jumlah, setJumlah] = useState('1');
  const [statusBayar, setStatusBayar] = useState<StatusBayar>('belum');
  const [saving, setSaving] = useState(false);

  const openModal = () => {
    setPelangganId(customers[0] ? String(customers[0].id) : '');
    setLayananId(services[0] ? String(services[0].id) : '');
    setJumlah('1');
    setStatusBayar('belum');
    setModalOpen(true);
  };

  const selectedService = services.find((s) => String(s.id) === layananId);
  const estimasiTotal = selectedService
    ? Math.round(
        (selectedService.harga * (Number(jumlah) || 0)) /
          selectedService.perJumlah
      )
    : 0;

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = `${order.nota} ${order.pelanggan.nama} ${order.layanan.nama}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesStatus =
      statusFilter === 'semua' || order.statusCucian === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!pelangganId || !layananId) {
      onNotify('Pastikan data pelanggan dan layanan tersedia');
      return;
    }

    setSaving(true);
    try {
      await pesananService.createPesanan({
        pelangganId: Number(pelangganId),
        layananId: Number(layananId),
        jumlah: Number(jumlah),
        statusCucian: 'diterima',
        statusBayar,
      });
      setModalOpen(false);
      onNotify('Pesanan berhasil disimpan ke database');
      await onRefresh();
    } catch (err) {
      onNotify(ambilPesanError(err, 'Gagal membuat pesanan'));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await pesananService.deletePesanan(id);
      onNotify('Pesanan berhasil dihapus');
      await onRefresh();
    } catch (err) {
      onNotify(ambilPesanError(err, 'Gagal menghapus pesanan'));
    }
  };

  return (
    <>
      <PageHead
        eyebrow="TRANSAKSI"
        title="Pesanan Laundry"
        desc="Buat, tinjau, dan kelola seluruh pesanan pelanggan."
        action={
          <Button onClick={openModal}>
            <Plus size={17} /> Buat Pesanan
          </Button>
        }
      />

      <div className="panel">
        <div className="toolbar wrap-toolbar">
          <div className="searchbox">
            <Search size={17} />
            <input
              placeholder="Cari nomor nota, pelanggan, atau layanan..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="filter-control">
            <Filter size={16} />
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'semua' | StatusCucian)
              }
            >
              <option value="semua">Semua Status</option>
              {DAFTAR_STATUS_CUCIAN.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <OrderTable
          orders={filteredOrders}
          showDetails
          onDelete={handleDelete}
        />
      </div>

      {modalOpen && (
        <Modal title="Buat Pesanan Baru" onClose={() => setModalOpen(false)}>
          <form onSubmit={handleCreate}>
            <label className="field">
              <span>Pelanggan</span>
              <select
                value={pelangganId}
                onChange={(e) => setPelangganId(e.target.value)}
                required
              >
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nama} ({c.telepon})
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Jenis layanan</span>
              <select
                value={layananId}
                onChange={(e) => setLayananId(e.target.value)}
                required
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nama} — {formatRupiah(s.harga)}/
                    {s.perJumlah > 1 ? `${s.perJumlah} ` : ''}
                    {s.satuan}
                  </option>
                ))}
              </select>
            </label>

            <Field
              label={`Jumlah (${selectedService?.satuan || 'kg'})`}
              value={jumlah}
              onChange={setJumlah}
              type="number"
              min={selectedService?.satuan === 'pcs' ? '1' : '0.1'}
              step={selectedService?.satuan === 'pcs' ? '1' : '0.1'}
              required
            />

            <label className="field">
              <span>Status pembayaran</span>
              <select
                value={statusBayar}
                onChange={(e) => setStatusBayar(e.target.value as StatusBayar)}
              >
                <option value="belum">Belum Bayar</option>
                <option value="lunas">Lunas</option>
              </select>
            </label>

            <div className="modal-total">
              Estimasi biaya <b>{formatRupiah(estimasiTotal)}</b>
            </div>

            {(customers.length === 0 || services.length === 0) && (
              <p style={{ color: '#d25d5d', fontSize: 12, marginBottom: 12 }}>
                Pastikan minimal ada 1 pelanggan dan 1 jenis layanan sebelum
                membuat pesanan.
              </p>
            )}

            <Button
              type="submit"
              disabled={saving || customers.length === 0 || services.length === 0}
            >
              {saving ? 'Menyimpan...' : 'Simpan Pesanan'}
            </Button>
          </form>
        </Modal>
      )}
    </>
  );
}
