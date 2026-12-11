import { useState } from 'react';
import type { FormEvent } from 'react';
import { Clock3, Edit3, Plus, Shirt, Trash2 } from 'lucide-react';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { Modal } from '../components/Modal';
import { PageHead } from '../components/PageHead';
import * as layananService from '../services/layananService';
import type { Layanan, SatuanLayanan } from '../types/laundry';
import { ambilPesanError, formatRupiah } from '../utils/format';

interface LayananPageProps {
  services: Layanan[];
  isOwner: boolean;
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
}

/** Halaman pengelolaan Jenis Layanan laundry (CRUD langsung ke server SQLite). */
export function LayananPage({
  services,
  isOwner,
  onRefresh,
  onNotify,
}: LayananPageProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [nama, setNama] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [harga, setHarga] = useState('10000');
  const [satuan, setSatuan] = useState<SatuanLayanan>('kg');
  const [perJumlah, setPerJumlah] = useState('1');
  const [estimasiHari, setEstimasiHari] = useState('2');
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setNama('');
    setDeskripsi('');
    setHarga('10000');
    setSatuan('kg');
    setPerJumlah('1');
    setEstimasiHari('2');
    setModalOpen(true);
  };

  const openEdit = (service: Layanan) => {
    setEditingId(service.id);
    setNama(service.nama);
    setDeskripsi(service.deskripsi);
    setHarga(String(service.harga));
    setSatuan(service.satuan);
    setPerJumlah(String(service.perJumlah));
    setEstimasiHari(String(service.estimasiHari));
    setModalOpen(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        nama,
        deskripsi,
        harga: Number(harga),
        satuan,
        perJumlah: Number(perJumlah),
        estimasiHari: Number(estimasiHari),
      };
      if (editingId !== null) {
        await layananService.updateLayanan(editingId, payload);
        onNotify('Layanan berhasil diperbarui');
      } else {
        await layananService.createLayanan(payload);
        onNotify('Layanan baru berhasil ditambahkan');
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      onNotify(ambilPesanError(err, 'Gagal menyimpan layanan'));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (service: Layanan) => {
    try {
      await layananService.deleteLayanan(service.id);
      onNotify(`Layanan ${service.nama} berhasil dihapus`);
      await onRefresh();
    } catch (err) {
      onNotify(ambilPesanError(err, 'Gagal menghapus layanan'));
    }
  };

  return (
    <>
      <PageHead
        eyebrow="PENGELOLAAN LAYANAN"
        title="Jenis Layanan"
        desc="Atur pilihan layanan, tarif, satuan, dan estimasi pengerjaan laundry."
        action={
          isOwner ? (
            <Button onClick={openCreate}>
              <Plus size={17} /> Tambah Layanan
            </Button>
          ) : undefined
        }
      />

      <div className="service-cards">
        {services.map((service, index) => (
          <div className="service-card" key={service.id}>
            <div className={`service-icon large s${index % 4}`}>
              <Shirt size={23} />
            </div>
            <span className="service-tag">LAYANAN LAUNDRY</span>
            <h3>{service.nama}</h3>
            <p>{service.deskripsi || 'Layanan laundry profesional'}</p>
            <div className="service-price">
              {formatRupiah(service.harga)}
              <small>
                {' '}
                / {service.perJumlah > 1 ? `${service.perJumlah} ` : ''}
                {service.satuan}
              </small>
            </div>
            <div className="service-duration">
              <Clock3 size={15} /> Estimasi {service.estimasiHari} hari
            </div>
            <div className="service-card-foot">
              <span className="available">
                <i /> Aktif
              </span>
              {isOwner && (
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="table-action"
                    title="Edit layanan"
                    onClick={() => openEdit(service)}
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    type="button"
                    className="table-action"
                    title="Hapus layanan"
                    onClick={() => handleDelete(service)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <Modal
          title={editingId !== null ? 'Edit Layanan' : 'Tambah Layanan'}
          onClose={() => setModalOpen(false)}
        >
          <form onSubmit={handleSave}>
            <Field
              label="Nama layanan"
              value={nama}
              onChange={setNama}
              placeholder="Contoh: Cuci + Setrika"
              required
            />
            <Field
              label="Deskripsi"
              value={deskripsi}
              onChange={setDeskripsi}
              placeholder="Keterangan singkat layanan"
            />
            <Field
              label="Harga (Rp)"
              value={harga}
              onChange={setHarga}
              type="number"
              min="500"
              required
            />
            <label className="field">
              <span>Satuan</span>
              <select
                value={satuan}
                onChange={(e) => setSatuan(e.target.value as SatuanLayanan)}
              >
                <option value="kg">Kilogram (kg)</option>
                <option value="pcs">Satuan (pcs)</option>
              </select>
            </label>
            <Field
              label="Per jumlah satuan"
              value={perJumlah}
              onChange={setPerJumlah}
              type="number"
              min="1"
              required
            />
            <Field
              label="Estimasi hari"
              value={estimasiHari}
              onChange={setEstimasiHari}
              type="number"
              min="1"
              required
            />
            <Button type="submit" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Layanan'}
            </Button>
          </form>
        </Modal>
      )}
    </>
  );
}
