import { useAutoRefresh } from '../../hooks/useAutoRefresh';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { AppButton } from '../../components/AppButton';
import { AppInput } from '../../components/AppInput';
import { useAuth } from '../../context/AuthContext';
import type { CustomerTabParamList } from '../../navigation/types';
import { createPesananPelanggan } from '../../services/authService';
import { fetchLayanan } from '../../services/layananService';
import { colors, radius, shadow } from '../../theme/colors';
import type { Layanan, MetodeLayanan, WaktuBayar } from '../../types/laundry';
import {
  ambilPesanError,
  DAFTAR_METODE_LAYANAN,
  DAFTAR_WAKTU_BAYAR,
  formatRupiah,
  labelWaktuBayar,
} from '../../utils/format';

type Route = RouteProp<CustomerTabParamList, 'Pesan'>;
type Nav = BottomTabNavigationProp<CustomerTabParamList, 'Pesan'>;

export function BuatPesananScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const { pelanggan, refreshPelangganData } = useAuth();

  const [layananList, setLayananList] = useState<Layanan[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [jumlahText, setJumlahText] = useState('1');
  const [metode, setMetode] = useState<MetodeLayanan>('antar_sendiri');
  const [waktuBayar, setWaktuBayar] = useState<WaktuBayar>('bayar_outlet');
  const [alamatAntar, setAlamatAntar] = useState(pelanggan?.alamat || '');
  const [jadwalJemput, setJadwalJemput] = useState('');
  const [catatan, setCatatan] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadServices = useCallback(async () => {
    setLoadingList(true);
    try {
      const data = await fetchLayanan();
      setLayananList(data);
      if (data.length > 0) {
        setSelectedId((prev) => prev ?? data[0].id);
      }
    } catch (err) {
      Alert.alert('Gagal memuat layanan', ambilPesanError(err));
    } finally {
      setLoadingList(false);
    }
  }, []);

  useAutoRefresh(async () => setLayananList(await fetchLayanan()));

  useEffect(() => {
    loadServices();
  }, [loadServices]);

  useEffect(() => {
    if (route.params?.layananId) {
      setSelectedId(route.params.layananId);
    }
  }, [route.params?.layananId]);

  useEffect(() => {
    if (!alamatAntar && pelanggan?.alamat) {
      setAlamatAntar(pelanggan.alamat);
    }
  }, [pelanggan?.alamat, alamatAntar]);

  useEffect(() => {
    if (metode === 'antar_sendiri' && waktuBayar !== 'bayar_outlet') {
      setWaktuBayar('bayar_outlet');
    }
  }, [metode, waktuBayar]);

  const selectedService = useMemo(
    () => layananList.find((item) => item.id === selectedId) || null,
    [layananList, selectedId]
  );

  const selectedMetode = useMemo(
    () => DAFTAR_METODE_LAYANAN.find((m) => m.value === metode)!,
    [metode]
  );

  const qty = Number(jumlahText.replace(',', '.')) || 0;
  const subtotal = selectedService
    ? Math.round((selectedService.harga * qty) / selectedService.perJumlah)
    : 0;
  const totalEstimasi = subtotal + selectedMetode.biaya;

  const handleSubmit = async () => {
    if (!selectedService) {
      Alert.alert('Validasi', 'Pilih jenis layanan terlebih dahulu.');
      return;
    }
    if (!(qty > 0) || (selectedService.satuan === 'pcs' && !Number.isInteger(qty))) {
      Alert.alert(
        'Validasi',
        selectedService.satuan === 'pcs'
          ? 'Jumlah untuk layanan pcs harus bilangan bulat lebih dari 0.'
          : 'Berat cucian harus lebih dari 0 kg.'
      );
      return;
    }
    if (metode !== 'antar_sendiri' && !alamatAntar.trim()) {
      Alert.alert('Validasi', 'Alamat wajib diisi untuk layanan Pick Up / Delivery.');
      return;
    }

    setSubmitting(true);
    try {
      const created = await createPesananPelanggan({
        layananId: selectedService.id,
        jumlah: qty,
        metodeLayanan: metode,
        alamatAntar: metode === 'antar_sendiri' ? undefined : alamatAntar.trim(),
        jadwalJemput: jadwalJemput.trim() || undefined,
        catatan: catatan.trim() || undefined,
        waktuBayar: metode === 'antar_sendiri' ? 'bayar_outlet' : waktuBayar,
      });
      await refreshPelangganData();
      setJumlahText('1');
      setJadwalJemput('');
      setCatatan('');
      Alert.alert(
        'Pesanan Berhasil Dibuat!',
        `Nomor nota Anda: ${created.nota}\nTotal tagihan: ${formatRupiah(
          created.totalHarga
        )}\nPembayaran: ${labelWaktuBayar(created.waktuBayar)} (Cash Only)`,
        [{ text: 'Lihat Pesanan', onPress: () => navigation.navigate('Beranda') }]
      );
    } catch (err) {
      Alert.alert('Gagal membuat pesanan', ambilPesanError(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingList) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Memuat layanan...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>1. Pilih Jenis Layanan</Text>
        <View style={styles.serviceList}>
          {layananList.map((item) => {
            const active = item.id === selectedId;
            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.85}
                onPress={() => setSelectedId(item.id)}
                style={[styles.serviceOption, active && styles.serviceOptionActive]}
              >
                <View style={{ flex: 1 }}>
                  <Text
                    style={[styles.serviceName, active && { color: colors.primary }]}
                  >
                    {item.nama}
                  </Text>
                  <Text style={styles.serviceDesc} numberOfLines={2}>
                    {item.deskripsi || `Estimasi ${item.estimasiHari} hari`}
                  </Text>
                </View>
                <View style={styles.servicePriceCol}>
                  <Text style={styles.servicePrice}>{formatRupiah(item.harga)}</Text>
                  <Text style={styles.serviceUnit}>
                    / {item.perJumlah > 1 ? `${item.perJumlah} ` : ''}
                    {item.satuan}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>2. Jumlah Cucian</Text>
        <View style={styles.card}>
          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => {
                const next = Math.max(1, qty - 1);
                setJumlahText(String(next));
              }}
            >
              <Ionicons name="remove" size={20} color={colors.primary} />
            </TouchableOpacity>
            <View style={{ flex: 1 }}>
              <AppInput
                label={`Jumlah (${selectedService?.satuan || 'kg'})`}
                value={jumlahText}
                onChangeText={setJumlahText}
                keyboardType={
                  selectedService?.satuan === 'pcs' ? 'number-pad' : 'decimal-pad'
                }
                placeholder="Contoh: 3"
              />
            </View>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setJumlahText(String(qty + 1))}
            >
              <Ionicons name="add" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>3. Metode Antar-Jemput</Text>
        <View style={styles.metodeGrid}>
          {DAFTAR_METODE_LAYANAN.map((opt) => {
            const active = opt.value === metode;
            return (
              <TouchableOpacity
                key={opt.value}
                activeOpacity={0.85}
                onPress={() => setMetode(opt.value)}
                style={[styles.metodeCard, active && styles.metodeCardActive]}
              >
                <Text
                  style={[styles.metodeTitle, active && { color: colors.primary }]}
                >
                  {opt.shortLabel}
                </Text>
                <Text style={styles.metodeCost}>
                  {opt.biaya === 0 ? 'Gratis' : `+${formatRupiah(opt.biaya)}`}
                </Text>
                <Text style={styles.metodeDesc} numberOfLines={2}>
                  {opt.desc}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {metode !== 'antar_sendiri' ? (
          <View style={[styles.card, { marginTop: 12 }]}>
            <AppInput
              label="Alamat Jemput / Antar"
              icon="location-outline"
              value={alamatAntar}
              onChangeText={setAlamatAntar}
              placeholder="Masukkan alamat lengkap"
              multiline
            />
            <AppInput
              label="Jadwal Penjemputan (opsional)"
              icon="time-outline"
              value={jadwalJemput}
              onChangeText={setJadwalJemput}
              placeholder="Contoh: Besok pagi jam 09:00"
            />
          </View>
        ) : null}

        <View style={[styles.card, { marginTop: 12 }]}>
          <AppInput
            label="Catatan untuk Outlet (opsional)"
            icon="document-text-outline"
            value={catatan}
            onChangeText={setCatatan}
            placeholder="Misal: Pisahkan baju putih, pewangi lembut"
          />
        </View>

        <Text style={styles.sectionTitle}>4. Pembayaran (Tunai / Cash Only)</Text>
        <View style={styles.cashNotice}>
          <Ionicons name="cash-outline" size={18} color={colors.primaryDark} />
          <Text style={styles.cashNoticeText}>
            Saat ini Laundry Ceria hanya menerima pembayaran{' '}
            <Text style={{ fontWeight: '800' }}>Tunai (Cash Only)</Text>. Status
            pesanan akan menjadi <Text style={{ fontWeight: '800' }}>Lunas</Text>{' '}
            setelah dikonfirmasi staf.
          </Text>
        </View>

        <View style={styles.payOptions}>
          {DAFTAR_WAKTU_BAYAR.filter(
            (opt) => metode !== 'antar_sendiri' || opt.value === 'bayar_outlet'
          ).map((opt) => {
            const active =
              (metode === 'antar_sendiri' ? 'bayar_outlet' : waktuBayar) ===
              opt.value;
            return (
              <TouchableOpacity
                key={opt.value}
                activeOpacity={0.85}
                onPress={() => setWaktuBayar(opt.value)}
                style={[styles.payCard, active && styles.payCardActive]}
              >
                <Ionicons
                  name={
                    opt.value === 'bayar_kurir'
                      ? 'bicycle-outline'
                      : 'storefront-outline'
                  }
                  size={20}
                  color={active ? colors.primary : colors.textSecondary}
                />
                <View style={{ flex: 1 }}>
                  <Text
                    style={[styles.payTitle, active && { color: colors.primary }]}
                  >
                    {opt.label}
                  </Text>
                  <Text style={styles.payDesc}>{opt.desc}</Text>
                </View>
                <Ionicons
                  name={active ? 'radio-button-on' : 'radio-button-off'}
                  size={20}
                  color={active ? colors.primary : colors.textLight}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Ringkasan Biaya */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryHead}>Ringkasan Estimasi</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              {selectedService?.nama || '-'} ({qty || 0}{' '}
              {selectedService?.satuan || 'kg'})
            </Text>
            <Text style={styles.summaryVal}>{formatRupiah(subtotal)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Biaya {selectedMetode.shortLabel}
            </Text>
            <Text style={styles.summaryVal}>
              {selectedMetode.biaya === 0
                ? 'Gratis'
                : formatRupiah(selectedMetode.biaya)}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Pembayaran</Text>
            <Text style={styles.summaryVal}>
              {labelWaktuBayar(
                metode === 'antar_sendiri' ? 'bayar_outlet' : waktuBayar
              )}{' '}
              (Cash)
            </Text>
          </View>
          <View style={styles.summaryTotalRow}>
            <Text style={styles.summaryTotalLabel}>Total Estimasi</Text>
            <Text style={styles.summaryTotalVal}>
              {formatRupiah(totalEstimasi)}
            </Text>
          </View>
        </View>

        <AppButton
          title="Konfirmasi Pesanan"
          icon="checkmark-circle-outline"
          onPress={handleSubmit}
          loading={submitting}
          style={{ marginTop: 14 }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 13,
    color: colors.textMuted,
  },
  content: {
    padding: 16,
    paddingBottom: 36,
  },
  sectionTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: colors.textHeading,
    marginTop: 10,
    marginBottom: 8,
  },
  serviceList: {
    gap: 8,
  },
  serviceOption: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  serviceOptionActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textHeading,
  },
  serviceDesc: {
    fontSize: 11.5,
    color: colors.textMuted,
    marginTop: 2,
  },
  servicePriceCol: {
    alignItems: 'flex-end',
  },
  servicePrice: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.primary,
  },
  serviceUnit: {
    fontSize: 10.5,
    color: colors.textMuted,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    paddingBottom: 2,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  qtyBtn: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  metodeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  metodeCard: {
    width: '48.7%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  metodeCardActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  metodeTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.textHeading,
  },
  metodeCost: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 2,
  },
  metodeDesc: {
    fontSize: 10.5,
    color: colors.textMuted,
    marginTop: 4,
    lineHeight: 14,
  },
  cashNotice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: radius.md,
    padding: 10,
    marginBottom: 8,
  },
  cashNoticeText: {
    flex: 1,
    fontSize: 11.5,
    color: colors.primaryDark,
    lineHeight: 16,
  },
  payOptions: {
    gap: 8,
  },
  payCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: 12,
  },
  payCardActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  payTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.textHeading,
  },
  payDesc: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
    lineHeight: 15,
  },
  summaryCard: {
    marginTop: 14,
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: radius.lg,
    padding: 14,
    ...shadow.card,
  },
  summaryHead: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.primaryDark,
    marginBottom: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  summaryVal: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textHeading,
  },
  summaryTotalRow: {
    marginTop: 8,
    paddingTop: 9,
    borderTopWidth: 1,
    borderTopColor: colors.primaryBorder,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryTotalLabel: {
    fontSize: 13.5,
    fontWeight: '800',
    color: colors.primaryDark,
  },
  summaryTotalVal: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
  },
});
