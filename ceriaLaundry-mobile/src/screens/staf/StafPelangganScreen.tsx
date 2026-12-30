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
import {
  createPelanggan,
  deletePelanggan,
  fetchPelanggan,
  updatePelanggan,
} from '../../services/pelangganService';
import { colors, radius, shadow } from '../../theme/colors';
import type { Pelanggan } from '../../types/laundry';
import { ambilPesanError, getInitials } from '../../utils/format';

export function StafPelangganScreen() {
  const [list, setList] = useState<Pelanggan[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState<Pelanggan | null>(null);
  const [nama, setNama] = useState('');
  const [telepon, setTelepon] = useState('');
  const [alamat, setAlamat] = useState('');
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      setList(await fetchPelanggan());
    } catch (err) {
      Alert.alert('Gagal memuat pelanggan', ambilPesanError(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useAutoRefresh(async () => setList(await fetchPelanggan()));

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (c) =>
        c.nama.toLowerCase().includes(q) ||
        c.telepon.toLowerCase().includes(q) ||
        c.alamat.toLowerCase().includes(q)
    );
  }, [list, query]);

  const openAdd = () => {
    setEditing(null);
    setNama('');
    setTelepon('');
    setAlamat('');
    setModalVisible(true);
  };

  const openEdit = (item: Pelanggan) => {
    setEditing(item);
    setNama(item.nama);
    setTelepon(item.telepon);
    setAlamat(item.alamat);
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!nama.trim() || telepon.trim().length < 8 || !alamat.trim()) {
      Alert.alert('Validasi', 'Nama, nomor HP (min 8 digit), dan alamat wajib diisi.');
      return;
    }

    setSaving(true);
    try {
      if (editing) {
        const updated = await updatePelanggan(editing.id, {
          nama: nama.trim(),
          telepon: telepon.trim(),
          alamat: alamat.trim(),
        });
        setList((prev) =>
          prev.map((c) => (c.id === updated.id ? { ...c, ...updated } : c))
        );
      } else {
        const created = await createPelanggan({
          nama: nama.trim(),
          telepon: telepon.trim(),
          alamat: alamat.trim(),
        });
        setList((prev) => [created, ...prev]);
      }
      setModalVisible(false);
    } catch (err) {
      Alert.alert('Gagal menyimpan', ambilPesanError(err));
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = (item: Pelanggan) => {
    Alert.alert('Hapus Pelanggan?', `Data ${item.nama} akan dihapus.`, [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          try {
            await deletePelanggan(item.id);
            setList((prev) => prev.filter((c) => c.id !== item.id));
          } catch (err) {
            Alert.alert('Gagal menghapus', ambilPesanError(err));
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchWrap}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={17} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Cari nama, telepon, atau alamat..."
            placeholderTextColor={colors.textLight}
            style={styles.searchInput}
          />
        </View>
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
              onRefresh={() => loadData(true)}
              colors={[colors.primary]}
            />
          }
        >
          {filtered.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{getInitials(item.nama)}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.nama}</Text>
                <Text style={styles.meta}>{item.telepon}</Text>
                <Text style={styles.meta} numberOfLines={2}>
                  {item.alamat}
                </Text>
                {item.jumlahPesanan !== undefined ? (
                  <Text style={styles.count}>
                    {item.jumlahPesanan} pesanan
                  </Text>
                ) : null}
              </View>
              <View style={styles.actions}>
                <TouchableOpacity
                  onPress={() => openEdit(item)}
                  style={styles.iconBtn}
                >
                  <Ionicons name="create-outline" size={18} color={colors.primary} />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => confirmDelete(item)}
                  style={styles.iconBtn}
                >
                  <Ionicons name="trash-outline" size={18} color={colors.danger} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      )}

      <TouchableOpacity style={styles.fab} onPress={openAdd} activeOpacity={0.85}>
        <Ionicons name="add" size={26} color={colors.white} />
      </TouchableOpacity>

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
                {editing ? 'Edit Pelanggan' : 'Tambah Pelanggan'}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={22} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <AppInput
              label="Nama Lengkap"
              icon="person-outline"
              value={nama}
              onChangeText={setNama}
            />
            <AppInput
              label="Nomor Telepon"
              icon="call-outline"
              value={telepon}
              onChangeText={setTelepon}
              keyboardType="phone-pad"
            />
            <AppInput
              label="Alamat"
              icon="location-outline"
              value={alamat}
              onChangeText={setAlamat}
              multiline
            />

            <AppButton
              title={editing ? 'Simpan Perubahan' : 'Tambah Pelanggan'}
              onPress={handleSave}
              loading={saving}
            />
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
  searchWrap: {
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchBox: {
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
  listContent: {
    padding: 16,
    paddingBottom: 92,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    ...shadow.card,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.primary,
    fontWeight: '800',
    fontSize: 15,
  },
  name: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.textHeading,
  },
  meta: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 1,
  },
  count: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 4,
  },
  iconBtn: {
    padding: 7,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceMuted,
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
});
