import { useAutoRefresh } from '../../hooks/useAutoRefresh';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppButton } from '../../components/AppButton';
import { AppInput } from '../../components/AppInput';
import { StatusBayarBadge, StatusCucianBadge } from '../../components/StatusBadge';
import { fetchLayanan } from '../../services/layananService';
import { fetchPelanggan } from '../../services/pelangganService';
import {
  createPesanan,
  deletePesanan,
  fetchPesanan,
  updateStatusPesanan,
} from '../../services/pesananService';
import { colors, radius, shadow } from '../../theme/colors';
import type {
  Layanan,
  Pelanggan,
  Pesanan,
  StatusBayar,
  StatusCucian,
} from '../../types/laundry';
import {
  ambilPesanError,
  DAFTAR_STATUS_CUCIAN,
  formatRupiah,
  formatTanggal,
  labelMetodeLayanan,
} from '../../utils/format';

export function StafPesananScreen() {
  const [orders, setOrders] = useState<Pesanan[]>([]);
  const [customers, setCustomers] = useState<Pelanggan[]>([]);
  const [services, setServices] = useState<Layanan[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [query, setQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'semua' | StatusCucian>('semua');

  // Action modal (update status / delete)
  const [selected, setSelected] = useState<Pesanan | null>(null);
  const [savingStatus, setSavingStatus] = useState(false);

  // Create modal
  const [createVisible, setCreateVisible] = useState(false);
  const [newPelangganId, setNewPelangganId] = useState<number | null>(null);
  const [newLayananId, setNewLayananId] = useState<number | null>(null);
  const [newJumlah, setNewJumlah] = useState('1');
  const [newBayar, setNewBayar] = useState<StatusBayar>('belum');
  const [creating, setCreating] = useState(false);

  const loadAll = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      const [pData, pelData, layData] = await Promise.all([
        fetchPesanan(),
        fetchPelanggan(),
        fetchLayanan(),
      ]);
      setOrders(pData);
      setCustomers(pelData);
      setServices(layData);
      if (pelData.length > 0) setNewPelangganId((prev) => prev ?? pelData[0].id);
      if (layData.length > 0) setNewLayananId((prev) => prev ?? layData[0].id);
    } catch (err) {
      Alert.alert('Gagal memuat pesanan', ambilPesanError(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useAutoRefresh(async () => { const [p, c, s] = await Promise.all([fetchPesanan(), fetchPelanggan(), fetchLayanan()]); setOrders(p); setCustomers(c); setServices(s); });

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((p) => {
      if (filterStatus !== 'semua' && p.statusCucian !== filterStatus) return false;
      if (!q) return true;
      return (
        p.nota.toLowerCase().includes(q) ||
        p.pelanggan.nama.toLowerCase().includes(q) ||
        p.layanan.nama.toLowerCase().includes(q)
      );
    });
  }, [orders, query, filterStatus]);

  const handleUpdateStatus = async (
    order: Pesanan,
    payload: { statusCucian?: StatusCucian; statusBayar?: StatusBayar }
  ) => {
    setSavingStatus(true);
    try {
      const updated = await updateStatusPesanan(order.id, payload);
      setOrders((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      setSelected(updated);
    } catch (err) {
      Alert.alert('Gagal memperbarui status', ambilPesanError(err));
    } finally {
      setSavingStatus(false);
    }
  };

  const handleDelete = (order: Pesanan) => {
    Alert.alert('Hapus Pesanan?', `Nota ${order.nota} akan dihapus permanen.`, [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          try {
            await deletePesanan(order.id);
            setOrders((prev) => prev.filter((item) => item.id !== order.id));
            setSelected(null);
          } catch (err) {
            Alert.alert('Gagal menghapus', ambilPesanError(err));
          }
        },
      },
    ]);
  };

  const selectedService = services.find((s) => s.id === newLayananId) || null;
  const qty = Number(newJumlah.replace(',', '.')) || 0;
  const estimasi = selectedService
    ? Math.round((selectedService.harga * qty) / selectedService.perJumlah)
    : 0;

  const handleCreate = async () => {
    if (!newPelangganId || !newLayananId || !selectedService) {
      Alert.alert('Validasi', 'Pilih pelanggan dan layanan terlebih dahulu.');
      return;
    }
    if (!(qty > 0) || (selectedService.satuan === 'pcs' && !Number.isInteger(qty))) {
      Alert.alert('Validasi', 'Masukkan berat/jumlah cucian yang valid.');
      return;
    }

    setCreating(true);
    try {
      const created = await createPesanan({
        pelangganId: newPelangganId,
        layananId: newLayananId,
        jumlah: qty,
        statusCucian: 'diterima',
        statusBayar: newBayar,
      });
      setOrders((prev) => [created, ...prev]);
      setNewJumlah('1');
      setNewBayar('belum');
      setCreateVisible(false);
      Alert.alert('Berhasil', `Pesanan ${created.nota} berhasil ditambahkan.`);
    } catch (err) {
      Alert.alert('Gagal menambah pesanan', ambilPesanError(err));
    } finally {
      setCreating(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topControls}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={17} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Cari nota, pelanggan, atau layanan..."
            placeholderTextColor={colors.textLight}
            style={styles.searchInput}
          />
          {query ? (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={17} color={colors.textLight} />
            </TouchableOpacity>
          ) : null}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {[{ value: 'semua' as const, label: 'Semua' }, ...DAFTAR_STATUS_CUCIAN].map(
            (item) => {
              const active = filterStatus === item.value;
              return (
                <TouchableOpacity
                  key={item.value}
                  onPress={() => setFilterStatus(item.value)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {item.label.replace('Sedang ', '')}
                  </Text>
                </TouchableOpacity>
              );
            }
          )}
        </ScrollView>
      </View>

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
              onRefresh={() => loadAll(true)}
              colors={[colors.primary]}
            />
          }
        >
          {filtered.length === 0 ? (
            <View style={styles.emptyCard}>
              <Ionicons name="receipt-outline" size={34} color={colors.textLight} />
              <Text style={styles.emptyText}>Tidak ada pesanan ditemukan.</Text>
            </View>
          ) : (
            filtered.map((p) => (
              <TouchableOpacity
                key={p.id}
                activeOpacity={0.86}
                style={styles.orderCard}
                onPress={() => setSelected(p)}
              >
                <View style={styles.cardHead}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.nota}>{p.nota}</Text>
                    <Text style={styles.custName}>{p.pelanggan.nama}</Text>
                    <Text style={styles.subText}>
                      {p.layanan.nama} • {p.jumlah} {p.layanan.satuan} •{' '}
                      {labelMetodeLayanan(p.metodeLayanan)}
                    </Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.totalText}>{formatRupiah(p.totalHarga)}</Text>
                    <Text style={styles.dateText}>{formatTanggal(p.tanggalMasuk)}</Text>
                  </View>
                </View>

                <View style={styles.cardFoot}>
                  <View style={styles.badgesRow}>
                    <StatusCucianBadge status={p.statusCucian} />
                    <StatusBayarBadge status={p.statusBayar} />
                  </View>
                  <Text style={styles.actionHint}>Kelola ›</Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      )}

      {/* FAB Tambah Pesanan */}
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => setCreateVisible(true)}
      >
        <Ionicons name="add" size={26} color={colors.white} />
      </TouchableOpacity>

      {/* Modal Kelola Status */}
      <Modal
        visible={!!selected}
        transparent
        animationType="slide"
        onRequestClose={() => setSelected(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHead}>
              <View>
                <Text style={styles.modalEyebrow}>KELOLA PESANAN</Text>
                <Text style={styles.modalTitle}>
                  {selected?.nota} — {selected?.pelanggan.nama}
                </Text>
              </View>
              <TouchableOpacity onPress={() => setSelected(null)}>
                <Ionicons name="close" size={22} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {selected ? (
              <ScrollView style={{ maxHeight: 420 }}>
                <Text style={styles.modalSubInfo}>
                  {selected.layanan.nama} ({selected.jumlah} {selected.layanan.satuan}) •{' '}
                  {formatRupiah(selected.totalHarga)}
                </Text>
                {selected.alamatAntar ? (
                  <Text style={styles.modalSubInfo}>
                    Alamat: {selected.alamatAntar}
                    {selected.jadwalJemput ? ` (${selected.jadwalJemput})` : ''}
                  </Text>
                ) : null}

                <Text style={styles.label}>Ubah Status Cucian</Text>
                <View style={styles.optionsWrap}>
                  {DAFTAR_STATUS_CUCIAN.map((s) => {
                    const active = selected.statusCucian === s.value;
                    return (
                      <TouchableOpacity
                        key={s.value}
                        disabled={savingStatus}
                        onPress={() =>
                          handleUpdateStatus(selected, { statusCucian: s.value })
                        }
                        style={[styles.optBtn, active && styles.optBtnActive]}
                      >
                        <Text
                          style={[
                            styles.optBtnText,
                            active && styles.optBtnTextActive,
                          ]}
                        >
                          {s.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <Text style={styles.label}>Status Pembayaran</Text>
                <View style={styles.payRow}>
                  {(['belum', 'lunas'] as StatusBayar[]).map((st) => {
                    const active = selected.statusBayar === st;
                    return (
                      <TouchableOpacity
                        key={st}
                        disabled={savingStatus}
                        onPress={() =>
                          handleUpdateStatus(selected, { statusBayar: st })
                        }
                        style={[styles.payBtn, active && styles.optBtnActive]}
                      >
                        <Text
                          style={[
                            styles.optBtnText,
                            active && styles.optBtnTextActive,
                          ]}
                        >
                          {st === 'lunas' ? 'Lunas' : 'Belum Bayar'}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <AppButton
                  title="Hapus Pesanan"
                  icon="trash-outline"
                  variant="danger"
                  onPress={() => handleDelete(selected)}
                  style={{ marginTop: 18 }}
                />
              </ScrollView>
            ) : null}
          </View>
        </View>
      </Modal>

      {/* Modal Tambah Pesanan */}
      <Modal
        visible={createVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setCreateVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHead}>
              <Text style={styles.modalTitle}>Tambah Pesanan Baru</Text>
              <TouchableOpacity onPress={() => setCreateVisible(false)}>
                <Ionicons name="close" size={22} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <ScrollView keyboardShouldPersistTaps="handled" style={{ maxHeight: 460 }}>
              <Text style={styles.label}>Pilih Pelanggan</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8, paddingBottom: 8 }}
              >
                {customers.map((c) => {
                  const active = c.id === newPelangganId;
                  return (
                    <TouchableOpacity
                      key={c.id}
                      onPress={() => setNewPelangganId(c.id)}
                      style={[styles.optBtn, active && styles.optBtnActive]}
                    >
                      <Text
                        style={[
                          styles.optBtnText,
                          active && styles.optBtnTextActive,
                        ]}
                      >
                        {c.nama}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              <Text style={styles.label}>Pilih Layanan</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8, paddingBottom: 12 }}
              >
                {services.map((s) => {
                  const active = s.id === newLayananId;
                  return (
                    <TouchableOpacity
                      key={s.id}
                      onPress={() => setNewLayananId(s.id)}
                      style={[styles.optBtn, active && styles.optBtnActive]}
                    >
                      <Text
                        style={[
                          styles.optBtnText,
                          active && styles.optBtnTextActive,
                        ]}
                      >
                        {s.nama} ({formatRupiah(s.harga)})
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              <AppInput
                label={`Jumlah (${selectedService?.satuan || 'kg'})`}
                value={newJumlah}
                onChangeText={setNewJumlah}
                keyboardType={
                  selectedService?.satuan === 'pcs' ? 'number-pad' : 'decimal-pad'
                }
              />

              <Text style={styles.label}>Status Bayar Awal</Text>
              <View style={styles.payRow}>
                {(['belum', 'lunas'] as StatusBayar[]).map((st) => {
                  const active = newBayar === st;
                  return (
                    <TouchableOpacity
                      key={st}
                      onPress={() => setNewBayar(st)}
                      style={[styles.payBtn, active && styles.optBtnActive]}
                    >
                      <Text
                        style={[styles.optBtnText, active && styles.optBtnTextActive]}
                      >
                        {st === 'lunas' ? 'Lunas' : 'Belum Bayar'}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <View style={styles.totalPreview}>
                <Text style={styles.totalPreviewLabel}>Total Tagihan</Text>
                <Text style={styles.totalPreviewVal}>{formatRupiah(estimasi)}</Text>
              </View>

              <AppButton
                title="Simpan Pesanan"
                icon="checkmark-outline"
                onPress={handleCreate}
                loading={creating}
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
  topControls: {
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingTop: 12,
  },
  searchBox: {
    marginHorizontal: 16,
    height: 42,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: colors.text,
  },
  chipsRow: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primaryBorder,
  },
  chipText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  listContent: {
    padding: 16,
    paddingBottom: 92,
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    marginTop: 8,
    color: colors.textMuted,
    fontSize: 13,
  },
  orderCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 10,
    ...shadow.card,
  },
  cardHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  nota: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.primary,
  },
  custName: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.textHeading,
    marginTop: 2,
  },
  subText: {
    fontSize: 11.5,
    color: colors.textMuted,
    marginTop: 2,
  },
  totalText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: colors.primary,
  },
  dateText: {
    fontSize: 10.5,
    color: colors.textLight,
    marginTop: 2,
  },
  cardFoot: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 6,
  },
  actionHint: {
    fontSize: 12,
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
    marginBottom: 12,
  },
  modalEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: colors.textMuted,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.textHeading,
  },
  modalSubInfo: {
    fontSize: 12.5,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
    marginTop: 10,
    marginBottom: 8,
  },
  optionsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optBtn: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderInput,
    backgroundColor: colors.surfaceMuted,
  },
  optBtnActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  optBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  optBtnTextActive: {
    color: colors.primary,
  },
  payRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  payBtn: {
    flex: 1,
    paddingVertical: 11,
    alignItems: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderInput,
    backgroundColor: colors.surfaceMuted,
  },
  totalPreview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    borderRadius: radius.md,
    padding: 12,
    marginBottom: 14,
  },
  totalPreviewLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.primaryDark,
  },
  totalPreviewVal: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.primary,
  },
});
