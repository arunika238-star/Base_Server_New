import { useAutoRefresh } from '../../hooks/useAutoRefresh';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppButton } from '../../components/AppButton';
import { AppInput } from '../../components/AppInput';
import { useAuth } from '../../context/AuthContext';
import {
  createLayanan,
  deleteLayanan,
  fetchLayanan,
  updateLayanan,
} from '../../services/layananService';
import { colors, radius, shadow } from '../../theme/colors';
import type { Layanan, SatuanLayanan } from '../../types/laundry';
import { ambilPesanError, formatRupiah } from '../../utils/format';

export function StafLayananScreen() {
  const { staf } = useAuth();
  const isOwner = staf?.role === 'owner';

  const [list, setList] = useState<Layanan[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState<Layanan | null>(null);
  const [nama, setNama] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [harga, setHarga] = useState('');
  const [satuan, setSatuan] = useState<SatuanLayanan>('kg');
  const [perJumlah, setPerJumlah] = useState('1');
  const [estimasiHari, setEstimasiHari] = useState('2');
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      setList(await fetchLayanan());
    } catch (err) {
      Alert.alert('Gagal memuat layanan', ambilPesanError(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useAutoRefresh(async () => setList(await fetchLayanan()));

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openAdd = () => {
    setEditing(null);
    setNama('');
    setDeskripsi('');
    setHarga('');
    setSatuan('kg');
    setPerJumlah('1');
    setEstimasiHari('2');
    setModalVisible(true);
  };

  const openEdit = (item: Layanan) => {
    setEditing(item);
    setNama(item.nama);
    setDeskripsi(item.deskripsi);
    setHarga(String(item.harga));
    setSatuan(item.satuan);
    setPerJumlah(String(item.perJumlah));
    setEstimasiHari(String(item.estimasiHari));
    setModalVisible(true);
  };

  const handleSave = async () => {
    const hargaNum = Number(harga);
    const perNum = Number(perJumlah);
    const estNum = Number(estimasiHari);
    if (!nama.trim() || !(hargaNum > 0) || !(perNum > 0) || !(estNum > 0)) {
      Alert.alert('Validasi', 'Lengkapi nama, harga, per jumlah, dan estimasi hari.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        nama: nama.trim(),
        deskripsi: deskripsi.trim(),
        harga: Math.round(hargaNum),
        satuan,
        perJumlah: Math.round(perNum),
        estimasiHari: Math.round(estNum),
      };
      if (editing) {
        const updated = await updateLayanan(editing.id, payload);
        setList((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
      } else {
        const created = await createLayanan(payload);
        setList((prev) => [...prev, created]);
      }
      setModalVisible(false);
    } catch (err) {
      Alert.alert('Gagal menyimpan', ambilPesanError(err));
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = (item: Layanan) => {
    Alert.alert('Hapus Layanan?', `Layanan "${item.nama}" akan dihapus.`, [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteLayanan(item.id);
            setList((prev) => prev.filter((l) => l.id !== item.id));
          } catch (err) {
            Alert.alert('Gagal menghapus', ambilPesanError(err));
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => loadData(true)}
              colors={[colors.primary]}
            />
          }
        >
          {!isOwner ? (
            <View style={styles.notice}>
              <Ionicons name="information-circle-outline" size={17} color={colors.info} />
              <Text style={styles.noticeText}>
                Mode lihat saja. Penambahan atau perubahan tarif layanan hanya dapat
                dilakukan oleh Owner.
              </Text>
            </View>
          ) : null}

          {list.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.cardTop}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.nama}</Text>
                  <Text style={styles.meta}>
                    Estimasi {item.estimasiHari} hari • per {item.perJumlah}{' '}
                    {item.satuan}
                  </Text>
                </View>
                <Text style={styles.price}>{formatRupiah(item.harga)}</Text>
              </View>

              {item.deskripsi ? <Text style={styles.desc}>{item.deskripsi}</Text> : null}

              {isOwner ? (
                <View style={styles.actions}>
                  <TouchableOpacity
                    onPress={() => openEdit(item)}
                    style={styles.linkBtn}
                  >
                    <Ionicons name="create-outline" size={15} color={colors.primary} />
                    <Text style={styles.linkText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => confirmDelete(item)}
                    style={styles.linkBtn}
                  >
                    <Ionicons name="trash-outline" size={15} color={colors.danger} />
                    <Text style={[styles.linkText, { color: colors.danger }]}>Hapus</Text>
                  </TouchableOpacity>
                </View>
              ) : null}
            </View>
          ))}
        </ScrollView>
      )}

      {isOwner ? (
        <TouchableOpacity style={styles.fab} onPress={openAdd} activeOpacity={0.85}>
          <Ionicons name="add" size={26} color={colors.white} />
        </TouchableOpacity>
      ) : null}

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHead}>
              <Text style={styles.modalTitle}>
                {editing ? 'Edit Layanan' : 'Tambah Layanan'}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={22} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <ScrollView keyboardShouldPersistTaps="handled" style={{ maxHeight: 460 }}>
              <AppInput label="Nama Layanan" value={nama} onChangeText={setNama} />
              <AppInput
                label="Deskripsi"
                value={deskripsi}
                onChangeText={setDeskripsi}
                multiline
              />
              <AppInput
                label="Harga (Rp)"
                value={harga}
                onChangeText={setHarga}
                keyboardType="number-pad"
              />

              <Text style={styles.label}>Satuan</Text>
              <View style={styles.unitRow}>
                {(['kg', 'pcs'] as SatuanLayanan[]).map((u) => {
                  const active = satuan === u;
                  return (
                    <TouchableOpacity
                      key={u}
                      onPress={() => setSatuan(u)}
                      style={[styles.unitBtn, active && styles.unitBtnActive]}
                    >
                      <Text
                        style={[
                          styles.unitText,
                          active && { color: colors.primary },
                        ]}
                      >
                        {u.toUpperCase()}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <View style={{ flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <AppInput
                    label="Per Jumlah"
                    value={perJumlah}
                    onChangeText={setPerJumlah}
                    keyboardType="number-pad"
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <AppInput
                    label="Estimasi (hari)"
                    value={estimasiHari}
                    onChangeText={setEstimasiHari}
                    keyboardType="number-pad"
                  />
                </View>
              </View>

              <AppButton
                title={editing ? 'Simpan Perubahan' : 'Tambah Layanan'}
                onPress={handleSave}
                loading={saving}
              />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    padding: 16,
    paddingBottom: 92,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.infoBg,
    borderRadius: radius.md,
    padding: 11,
    marginBottom: 12,
  },
  noticeText: {
    flex: 1,
    fontSize: 12,
    color: colors.info,
    lineHeight: 17,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 15,
    marginBottom: 10,
    ...shadow.card,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  name: {
    fontSize: 15.5,
    fontWeight: '800',
    color: colors.textHeading,
  },
  meta: {
    fontSize: 11.5,
    color: colors.textMuted,
    marginTop: 2,
  },
  price: {
    fontSize: 16.5,
    fontWeight: '800',
    color: colors.primary,
  },
  desc: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 17,
    marginTop: 8,
  },
  actions: {
    flexDirection: 'row',
    gap: 18,
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  linkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  linkText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primary,
  },
  fab: {
    position: 'absolute',
    right: 18,
    bottom: 18,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.floating,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 18,
    paddingBottom: 28,
  },
  modalHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.textHeading,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  unitRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  unitBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderInput,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
  },
  unitBtnActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  unitText: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.textSecondary,
  },
});
