import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { PageHead } from '../components/PageHead';
import * as authService from '../services/authService';
import type { Staf } from '../types/laundry';
import { ambilPesanError } from '../utils/format';

interface ProfilPageProps {
  user: Staf;
  onUserUpdated: (updated: Staf) => void;
  onNotify: (msg: string) => void;
}

/** Halaman pengaturan profil akun yang tersimpan di tabel staf SQLite. */
export function ProfilPage({
  user,
  onUserUpdated,
  onNotify,
}: ProfilPageProps) {
  const [nama, setNama] = useState(user.nama);
  const [passwordBaru, setPasswordBaru] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNama(user.nama);
  }, [user.nama]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    const namaTrim = nama.trim();
    if (!namaTrim) {
      onNotify('Nama lengkap wajib diisi');
      return;
    }

    setSaving(true);
    try {
      const updated = await authService.updateProfile(namaTrim, passwordBaru);
      onUserUpdated(updated);
      setPasswordBaru('');
      onNotify('Profil berhasil diperbarui di server');
    } catch (err) {
      onNotify(ambilPesanError(err, 'Gagal memperbarui profil'));
    } finally {
      setSaving(false);
    }
  };

  const initial = user.nama ? user.nama.charAt(0).toUpperCase() : 'A';

  return (
    <>
      <PageHead
        eyebrow="PENGATURAN AKUN"
        title="Profil Pengguna"
        desc="Kelola informasi akun staf/owner Laundry Ceria."
      />

      <div className="profile-layout">
        <section className="panel profile-card">
          <div className="profile-cover" />
          <div className="profile-photo">{initial}</div>
          <h3>{user.nama}</h3>
          <p>@{user.username}</p>
          <span className="profile-status">
            <i /> Akun aktif
          </span>
          <div className="profile-meta">
            <div>
              <small>ID Akun</small>
              <b>#{user.id}</b>
            </div>
            <div>
              <small>Hak akses</small>
              <b>{user.role === 'owner' ? 'Owner' : 'Staf Kasir'}</b>
            </div>
          </div>
        </section>

        <section className="panel profile-form">
          <div className="panel-head">
            <div>
              <h3>Informasi Pribadi</h3>
              <p>Perubahan akan disimpan langsung ke database SQLite.</p>
            </div>
          </div>
          <form onSubmit={handleSave}>
            <Field label="Nama lengkap" value={nama} onChange={setNama} required />
            <Field
              label="Password baru (opsional)"
              value={passwordBaru}
              onChange={setPasswordBaru}
              type="password"
              placeholder="Kosongkan jika tidak ingin mengganti password"
            />
            <div className="form-actions">
              <Button type="submit" disabled={saving}>
                {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
              </Button>
            </div>
          </form>
        </section>
      </div>
    </>
  );
}
