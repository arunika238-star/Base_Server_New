import { useState } from 'react';
import type { FormEvent } from 'react';
import { Edit3, Plus, Search, Trash2 } from 'lucide-react';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { Modal } from '../components/Modal';
import { PageHead } from '../components/PageHead';
import * as pelangganService from '../services/pelangganService';
import type { Pelanggan } from '../types/laundry';
import { ambilPesanError } from '../utils/format';

interface PelangganPageProps {
  customers: Pelanggan[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
}

/** Halaman manajemen data Pelanggan (CRUD langsung ke server SQLite). */
export function PelangganPage({
  customers,
  onRefresh,
  onNotify,
}: PelangganPageProps) {
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [nama, setNama] = useState('');
  const [telepon, setTelepon] = useState('');
  const [alamat, setAlamat] = useState('');
  const [saving, setSaving] = useState(false);

  const filtered = customers.filter((c) =>
    `${c.id} ${c.nama} ${c.telepon} ${c.alamat}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  const openCreate = () => {
    setEditingId(null);
    setNama('');
    setTelepon('');
    setAlamat('');
    setModalOpen(true);
  };

  const openEdit = (pelanggan: Pelanggan) => {
    setEditingId(pelanggan.id);
    setNama(pelanggan.nama);
    setTelepon(pelanggan.telepon);
    setAlamat(pelanggan.alamat);
    setModalOpen(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId !== null) {
        await pelangganService.updatePelanggan(editingId, {
          nama,
          telepon,
          alamat,
        });
        onNotify('Data pelanggan berhasil diperbarui');
      } else {
        await pelangganService.createPelanggan({ nama, telepon, alamat });
        onNotify('Pelanggan baru berhasil ditambahkan');
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      onNotify(ambilPesanError(err, 'Gagal menyimpan pelanggan'));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (pelanggan: Pelanggan) => {
    try {
      await pelangganService.deletePelanggan(pelanggan.id);
      onNotify(`Pelanggan ${pelanggan.nama} berhasil dihapus`);
      await onRefresh();
    } catch (err) {
      onNotify(ambilPesanError(err, 'Gagal menghapus pelanggan'));
    }
  };

  return (
    <>
      <PageHead
        eyebrow="MANAJEMEN DATA"
        title="Data Pelanggan"
        desc="Kelola informasi pelanggan Laundry Ceria langsung dari database SQLite."
        action={
          <Button onClick={openCreate}>
            <Plus size={17} /> Tambah Pelanggan
          </Button>
        }
      />

      <div className="panel">
        <div className="toolbar">
          <div className="searchbox">
            <Search size={17} />
            <input
              placeholder="Cari nama, nomor telepon, alamat..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <span className="result-count">{filtered.length} pelanggan</span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>NAMA PELANGGAN</th>
                <th>NOMOR TELEPON</th>
                <th>ALAMAT</th>
                <th>PESANAN</th>
                <th>AKSI</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const initials = c.nama
                  .split(' ')
                  .map((word) => word[0])
                  .slice(0, 2)
                  .join('')
                  .toUpperCase();
                return (
                  <tr key={c.id}>
                    <td className="id-cell">
                      C-{String(c.id).padStart(3, '0')}
                    </td>
                    <td>
                      <div className="person">
                        <span>{initials}</span>
                        <b>{c.nama}</b>
                      </div>
                    </td>
                    <td>{c.telepon}</td>
                    <td>{c.alamat}</td>
                    <td>{c.jumlahPesanan ?? 0} kali</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          type="button"
                          className="table-action"
                          title="Edit pelanggan"
                          onClick={() => openEdit(c)}
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          type="button"
                          className="table-action"
                          title="Hapus pelanggan"
                          onClick={() => handleDelete(c)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <Modal
          title={editingId !== null ? 'Edit Pelanggan' : 'Tambah Pelanggan'}
          onClose={() => setModalOpen(false)}
        >
          <form onSubmit={handleSave}>
            <Field
              label="Nama lengkap"
              value={nama}
              onChange={setNama}
              placeholder="Contoh: Budi Santoso"
              required
            />
            <Field
              label="Nomor telepon"
              value={telepon}
              onChange={setTelepon}
              placeholder="Contoh: 081234567890"
              required
            />
            <Field
              label="Alamat"
              value={alamat}
              onChange={setAlamat}
              placeholder="Contoh: Jl. Merdeka No. 10"
              required
            />
            <Button type="submit" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Pelanggan'}
            </Button>
          </form>
        </Modal>
      )}
    </>
  );
}
