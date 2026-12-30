import React, { useCallback, useMemo, useState } from 'react';
import {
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
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { AppButton } from '../../components/AppButton';
import { OrderStepper } from '../../components/OrderStepper';
import { StatusBayarBadge, StatusCucianBadge } from '../../components/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import type { CustomerTabParamList } from '../../navigation/types';
import { cancelPesananPelanggan } from '../../services/authService';
import { colors, radius, shadow } from '../../theme/colors';
import type { Pesanan, StatusCucian } from '../../types/laundry';
import {
  ambilPesanError,
  DAFTAR_STATUS_CUCIAN,
  formatRupiah,
  formatTanggal,
  getInitials,
  instruksiBayarTunai,
  labelMetodeLayanan,
  labelWaktuBayar,
} from '../../utils/format';

type Nav = BottomTabNavigationProp<CustomerTabParamList, 'Beranda'>;

export function PelangganHomeScreen() {
  const navigation = useNavigation<Nav>();
  const { pelanggan, pesananPelanggan, refreshPelangganData } = useAuth();

  const [refreshing, setRefreshing] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'semua' | 'belum_bayar' | StatusCucian>('semua');
  const [query, setQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Pesanan | null>(null);
  const [cancelingId, setCancelingId] = useState<number | null>(null);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await refreshPelangganData();
    } catch (err) {
      Alert.alert('Gagal memuat', ambilPesanError(err));
    } finally {
      setRefreshing(false);
    }
  }, [refreshPelangganData]);

  const stats = useMemo(() => {
    const total = pesananPelanggan.length;
    const selesai = pesananPelanggan.filter((p) => p.statusCucian === 'selesai').length;
    const diproses = total - selesai;
    const unpaidOrders = pesananPelanggan.filter((p) => p.statusBayar === 'belum');
    const unpaidCount = unpaidOrders.length;
    const unpaidTotal = unpaidOrders.reduce((sum, p) => sum + Number(p.totalHarga || 0), 0);
    return { total, diproses, selesai, unpaidCount, unpaidTotal };
  }, [pesananPelanggan]);

  const filteredOrders = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pesananPelanggan.filter((p) => {
      if (filterStatus === 'belum_bayar' && p.statusBayar !== 'belum') return false;
      if (
        filterStatus !== 'semua' &&
        filterStatus !== 'belum_bayar' &&
        p.statusCucian !== filterStatus
      ) {
        return false;
      }
      if (!q) return true;
      return (
        p.nota.toLowerCase().includes(q) ||
        p.layanan.nama.toLowerCase().includes(q)
      );
    });
  }, [pesananPelanggan, filterStatus, query]);

  const confirmCancel = (order: Pesanan) => {
    Alert.alert(
      'Batalkan Pesanan?',
      `Nota ${order.nota} (${order.layanan.nama}) akan dihapus dari daftar pesanan Anda.`,
      [
        { text: 'Kembali', style: 'cancel' },
        {
          text: 'Batalkan Pesanan',
          style: 'destructive',
          onPress: async () => {
            setCancelingId(order.id);
            try {
              await cancelPesananPelanggan(order.id);
              await refreshPelangganData();
              setSelectedOrder(null);
              Alert.alert('Berhasil', `Pesanan ${order.nota} telah dibatalkan.`);
            } catch (err) {
              Alert.alert('Gagal membatalkan', ambilPesanError(err));
            } finally {
              setCancelingId(null);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
      >
        {/* Hero Header */}
        <View style={styles.hero}>
          <View style={styles.heroRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroGreeting}>HALO PELANGGAN</Text>
              <Text style={styles.heroName}>{pelanggan?.nama || 'Pelanggan'}</Text>
              <View style={styles.metaRow}>
                <Ionicons name="call-outline" size={12} color="#d4f1df" />
                <Text style={styles.heroMeta}>{pelanggan?.telepon || '-'}</Text>
              </View>
            </View>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{getInitials(pelanggan?.nama)}</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{stats.total}</Text>
              <Text style={styles.statLabel}>Total Pesanan</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{stats.diproses}</Text>
              <Text style={styles.statLabel}>Sedang Diproses</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{stats.selesai}</Text>
              <Text style={styles.statLabel}>Selesai</Text>
            </View>
          </View>
        </View>

        {/* CTA Buat Pesanan */}
        <View style={styles.ctaWrap}>
          <AppButton
            title="Buat Pesanan Baru (Pick Up / Delivery)"
            icon="add-circle-outline"
            onPress={() => navigation.navigate('Pesan')}
          />
        </View>

        {/* Ringkasan Tagihan Tunai Belum Bayar */}
        {stats.unpaidCount > 0 ? (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() =>
              setFilterStatus((prev) =>
                prev === 'belum_bayar' ? 'semua' : 'belum_bayar'
              )
            }
            style={styles.unpaidCard}
          >
            <View style={styles.unpaidIconWrap}>
              <Ionicons name="cash-outline" size={20} color={colors.warning} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.unpaidEyebrow}>
                TAGIHAN TUNAI • {stats.unpaidCount} PESANAN
              </Text>
              <Text style={styles.unpaidTotal}>
                {formatRupiah(stats.unpaidTotal)}
              </Text>
              <Text style={styles.unpaidSub}>
                Siapkan uang tunai (Cash Only) saat serah/ambil cucian.
              </Text>
            </View>
            <View style={styles.unpaidAction}>
              <Text style={styles.unpaidActionText}>
                {filterStatus === 'belum_bayar' ? 'Semua' : 'Lihat'}
              </Text>
            </View>
          </TouchableOpacity>
        ) : null}

        {/* Search */}
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={17} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Cari nomor nota atau nama layanan..."
            placeholderTextColor={colors.textLight}
            style={styles.searchInput}
          />
          {query ? (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={17} color={colors.textLight} />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Status Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {[
            { value: 'semua' as const, label: 'Semua' },
            { value: 'belum_bayar' as const, label: 'Belum Bayar' },
            ...DAFTAR_STATUS_CUCIAN,
          ].map(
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

        <Text style={styles.sectionTitle}>
          Pesanan Saya ({filteredOrders.length})
        </Text>

        {filteredOrders.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="basket-outline" size={38} color={colors.primary} />
            <Text style={styles.emptyTitle}>
              {pesananPelanggan.length === 0
                ? 'Belum ada pesanan'
                : 'Pesanan tidak ditemukan'}
            </Text>
            <Text style={styles.emptySub}>
              {pesananPelanggan.length === 0
                ? 'Yuk buat pesanan laundry pertama Anda dengan layanan antar-jemput atau datang langsung.'
                : 'Coba ubah filter status atau kata kunci pencarian.'}
            </Text>
          </View>
        ) : (
          filteredOrders.map((order) => {
            const canCancel =
              order.statusCucian === 'diterima' && order.statusBayar === 'belum';
            return (
              <View key={order.id} style={styles.orderCard}>
                <View style={styles.orderHead}>
                  <View style={{ flex: 1 }}>
                    <View style={styles.idRow}>
                      <Text style={styles.nota}>{order.nota}</Text>
                      <View style={styles.metodePill}>
                        <Ionicons
                          name="bicycle-outline"
                          size={11}
                          color={colors.primary}
                        />
                        <Text style={styles.metodeText}>
                          {labelMetodeLayanan(order.metodeLayanan)}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.serviceName}>{order.layanan.nama}</Text>
                    <Text style={styles.orderSub}>
                      {order.jumlah} {order.layanan.satuan} •{' '}
                      {formatTanggal(order.tanggalMasuk)}
                    </Text>
                  </View>

                  <View style={styles.orderRight}>
                    <Text style={styles.orderTotal}>
                      {formatRupiah(order.totalHarga)}
                    </Text>
                    <StatusBayarBadge status={order.statusBayar} />
                  </View>
                </View>

                <View style={styles.statusRow}>
                  <StatusCucianBadge status={order.statusCucian} />
                  <View style={styles.cashPill}>
                    <Ionicons
                      name="cash-outline"
                      size={11}
                      color={colors.textSecondary}
                    />
                    <Text style={styles.cashPillText}>
                      {labelWaktuBayar(order.waktuBayar)}
                    </Text>
                  </View>
                </View>

                <OrderStepper status={order.statusCucian} />

                {order.alamatAntar ? (
                  <View style={styles.logisticsBox}>
                    <Ionicons
                      name="location-outline"
                      size={13}
                      color={colors.primaryDark}
                    />
                    <Text style={styles.logisticsText} numberOfLines={2}>
                      {order.alamatAntar}
                      {order.jadwalJemput ? ` • Jadwal: ${order.jadwalJemput}` : ''}
                    </Text>
                  </View>
                ) : null}

                <View style={styles.orderActions}>
                  <TouchableOpacity
                    style={styles.linkBtn}
                    onPress={() => setSelectedOrder(order)}
                  >
                    <Ionicons name="receipt-outline" size={14} color={colors.primary} />
                    <Text style={styles.linkBtnText}>Detail & Struk</Text>
                  </TouchableOpacity>

                  {canCancel ? (
                    <TouchableOpacity
                      style={styles.linkBtn}
                      disabled={cancelingId === order.id}
                      onPress={() => confirmCancel(order)}
                    >
                      <Ionicons name="trash-outline" size={14} color={colors.danger} />
                      <Text style={[styles.linkBtnText, { color: colors.danger }]}>
                        {cancelingId === order.id ? 'Membatalkan...' : 'Batalkan'}
                      </Text>
                    </TouchableOpacity>
                  ) : null}
                </View>
              </View>
            );
          })
        )}
      </ScrollView>

      {/* Modal Detail / Struk */}
      <Modal
        visible={!!selectedOrder}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedOrder(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHead}>
              <View>
                <Text style={styles.modalEyebrow}>STRUK PESANAN</Text>
                <Text style={styles.modalTitle}>{selectedOrder?.nota}</Text>
              </View>
              <TouchableOpacity
                onPress={() => setSelectedOrder(null)}
                style={styles.closeBtn}
              >
                <Ionicons name="close" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {selectedOrder ? (
              <ScrollView
                showsVerticalScrollIndicator={false}
                style={{ maxHeight: 420 }}
              >
                <View style={styles.receiptRows}>
                  <ReceiptRow label="Layanan" value={selectedOrder.layanan.nama} />
                  <ReceiptRow
                    label="Jumlah"
                    value={`${selectedOrder.jumlah} ${selectedOrder.layanan.satuan}`}
                  />
                  <ReceiptRow
                    label="Metode"
                    value={labelMetodeLayanan(selectedOrder.metodeLayanan)}
                  />
                  <ReceiptRow
                    label="Tanggal Masuk"
                    value={formatTanggal(selectedOrder.tanggalMasuk)}
                  />
                  <ReceiptRow
                    label="Status Cucian"
                    value={
                      DAFTAR_STATUS_CUCIAN.find(
                        (s) => s.value === selectedOrder.statusCucian
                      )?.label || selectedOrder.statusCucian
                    }
                  />
                  <ReceiptRow
                    label="Status Bayar"
                    value={
                      selectedOrder.statusBayar === 'lunas' ? 'Lunas' : 'Belum Bayar'
                    }
                  />
                  <ReceiptRow
                    label="Pembayaran"
                    value={`Cash Only • ${labelWaktuBayar(
                      selectedOrder.waktuBayar
                    )}`}
                  />
                  {selectedOrder.biayaAntar ? (
                    <ReceiptRow
                      label="Ongkos Antar-Jemput"
                      value={formatRupiah(selectedOrder.biayaAntar)}
                    />
                  ) : null}
                  {selectedOrder.alamatAntar ? (
                    <ReceiptRow label="Alamat" value={selectedOrder.alamatAntar} />
                  ) : null}
                  {selectedOrder.jadwalJemput ? (
                    <ReceiptRow label="Jadwal" value={selectedOrder.jadwalJemput} />
                  ) : null}
                  {selectedOrder.catatan ? (
                    <ReceiptRow label="Catatan" value={selectedOrder.catatan} />
                  ) : null}
                  <View style={styles.receiptTotalRow}>
                    <Text style={styles.receiptTotalLabel}>Total Pembayaran</Text>
                    <Text style={styles.receiptTotalVal}>
                      {formatRupiah(selectedOrder.totalHarga)}
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    styles.cashInfoBox,
                    selectedOrder.statusBayar === 'lunas'
                      ? styles.cashInfoBoxPaid
                      : styles.cashInfoBoxUnpaid,
                  ]}
                >
                  <Ionicons
                    name={
                      selectedOrder.statusBayar === 'lunas'
                        ? 'checkmark-circle-outline'
                        : 'cash-outline'
                    }
                    size={18}
                    color={
                      selectedOrder.statusBayar === 'lunas'
                        ? colors.success
                        : colors.warning
                    }
                  />
                  <View style={{ flex: 1 }}>
                    <Text
                      style={[
                        styles.cashInfoTitle,
                        {
                          color:
                            selectedOrder.statusBayar === 'lunas'
                              ? colors.success
                              : colors.warning,
                        },
                      ]}
                    >
                      {selectedOrder.statusBayar === 'lunas'
                        ? 'Pembayaran Tunai Lunas'
                        : 'Instruksi Pembayaran Tunai (Cash Only)'}
                    </Text>
                    <Text style={styles.cashInfoText}>
                      {selectedOrder.statusBayar === 'lunas'
                        ? 'Pembayaran tunai telah diterima dan dikonfirmasi oleh staf Laundry Ceria. Terima kasih!'
                        : `Siapkan uang pas ${formatRupiah(
                            selectedOrder.totalHarga
                          )}. ${instruksiBayarTunai(
                            selectedOrder.waktuBayar,
                            selectedOrder.metodeLayanan
                          )} Status berubah menjadi Lunas setelah dikonfirmasi staf.`}
                    </Text>
                  </View>
                </View>
              </ScrollView>
            ) : null}

            <AppButton
              title="Tutup"
              variant="secondary"
              onPress={() => setSelectedOrder(null)}
              style={{ marginTop: 14 }}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function ReceiptRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.receiptRow}>
      <Text style={styles.receiptLabel}>{label}</Text>
      <Text style={styles.receiptValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  content: {
    paddingBottom: 28,
    backgroundColor: colors.background,
    flexGrow: 1,
  },
  hero: {
    backgroundColor: colors.primary,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  heroGreeting: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
    color: '#c9efd9',
  },
  heroName: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.white,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 3,
  },
  heroMeta: {
    fontSize: 12,
    color: '#d4f1df',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '800',
  },
  statsRow: {
    marginTop: 18,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  statNum: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.white,
  },
  statLabel: {
    fontSize: 10.5,
    color: '#d9f2e3',
    marginTop: 2,
  },
  ctaWrap: {
    paddingHorizontal: 16,
    marginTop: 14,
  },
  searchBox: {
    marginHorizontal: 16,
    marginTop: 12,
    height: 44,
    backgroundColor: colors.surface,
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
    paddingVertical: 12,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primaryBorder,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textHeading,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  emptyCard: {
    marginHorizontal: 16,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 28,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.textHeading,
    marginTop: 10,
  },
  emptySub: {
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 5,
    lineHeight: 18,
  },
  orderCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    ...shadow.card,
  },
  orderHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  idRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  nota: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.primary,
  },
  metodePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  metodeText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.primaryDark,
  },
  serviceName: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.textHeading,
    marginTop: 4,
  },
  orderSub: {
    fontSize: 11.5,
    color: colors.textMuted,
    marginTop: 2,
  },
  orderRight: {
    alignItems: 'flex-end',
    gap: 5,
  },
  orderTotal: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.primary,
  },
  statusRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  cashPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  cashPillText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  unpaidCard: {
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: colors.warningBg,
    borderWidth: 1,
    borderColor: '#f0d8b3',
    borderRadius: radius.lg,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    ...shadow.card,
  },
  unpaidIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unpaidEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
    color: colors.warning,
  },
  unpaidTotal: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.textHeading,
    marginTop: 1,
  },
  unpaidSub: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
    lineHeight: 15,
  },
  unpaidAction: {
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#f0d8b3',
  },
  unpaidActionText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: colors.warning,
  },
  logisticsBox: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    backgroundColor: colors.primaryLight,
    borderRadius: radius.sm,
    padding: 8,
  },
  logisticsText: {
    flex: 1,
    fontSize: 11,
    color: colors.primaryDark,
    lineHeight: 16,
  },
  orderActions: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  linkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  linkBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    padding: 18,
  },
  modalCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 18,
    ...shadow.floating,
  },
  modalHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    marginBottom: 12,
  },
  modalEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: colors.textMuted,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.primary,
    marginTop: 2,
  },
  closeBtn: {
    padding: 4,
  },
  receiptRows: {
    gap: 9,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  receiptLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },
  receiptValue: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textHeading,
    textAlign: 'right',
  },
  receiptTotalRow: {
    marginTop: 6,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  receiptTotalLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  receiptTotalVal: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
  },
  cashInfoBox: {
    marginTop: 12,
    borderRadius: radius.md,
    borderWidth: 1,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  cashInfoBoxUnpaid: {
    backgroundColor: colors.warningBg,
    borderColor: '#f0d8b3',
  },
  cashInfoBoxPaid: {
    backgroundColor: colors.successBg,
    borderColor: colors.primaryBorder,
  },
  cashInfoTitle: {
    fontSize: 12,
    fontWeight: '800',
  },
  cashInfoText: {
    fontSize: 11.5,
    color: colors.textSecondary,
    marginTop: 3,
    lineHeight: 16,
  },
});
