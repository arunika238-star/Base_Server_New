import { useAutoRefresh } from '../../hooks/useAutoRefresh';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { StatusBayarBadge, StatusCucianBadge } from '../../components/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import type { StaffTabParamList } from '../../navigation/types';
import { fetchDashboard } from '../../services/dashboardService';
import { colors, radius, shadow } from '../../theme/colors';
import type { DashboardSummary } from '../../types/laundry';
import {
  ambilPesanError,
  formatRupiah,
  formatTanggal,
  getInitials,
} from '../../utils/format';

type Nav = BottomTabNavigationProp<StaffTabParamList, 'Dashboard'>;

export function StafDashboardScreen() {
  const navigation = useNavigation<Nav>();
  const { staf } = useAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      setSummary(await fetchDashboard());
    } catch (err) {
      Alert.alert('Gagal memuat dashboard', ambilPesanError(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useAutoRefresh(async () => setSummary(await fetchDashboard()));

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const maxBar = Math.max(
    1,
    ...(summary?.pendapatanBulanan.map((b) => b.total) || [1])
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadData(true)}
            colors={[colors.primary]}
          />
        }
      >
        <View style={styles.hero}>
          <View style={styles.heroRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>
                PANEL {staf?.role === 'owner' ? 'OWNER' : 'STAF'}
              </Text>
              <Text style={styles.heroName}>{staf?.nama || 'Admin'}</Text>
              <Text style={styles.heroSub}>Ringkasan operasional Laundry Ceria</Text>
            </View>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{getInitials(staf?.nama)}</Text>
            </View>
          </View>
        </View>

        {loading ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : summary ? (
          <View style={styles.body}>
            <View style={styles.statsGrid}>
              <StatCard
                icon="receipt-outline"
                iconBg={colors.primarySoft}
                iconColor={colors.primary}
                label="Total Pesanan"
                value={String(summary.totalPesanan)}
                foot={`${summary.pesananSelesai} selesai`}
              />
              <StatCard
                icon="time-outline"
                iconBg={colors.warningBg}
                iconColor={colors.warning}
                label="Perlu Diproses"
                value={String(summary.perluDiproses)}
                foot={`${summary.totalPelanggan} pelanggan`}
              />
              <StatCard
                icon="cash-outline"
                iconBg={colors.infoBg}
                iconColor={colors.info}
                label="Pendapatan Lunas"
                value={formatRupiah(summary.totalPendapatan)}
                foot={`${summary.transaksiLunas} transaksi`}
              />
              <StatCard
                icon="alert-circle-outline"
                iconBg={colors.dangerBg}
                iconColor={colors.danger}
                label="Belum Dibayar"
                value={formatRupiah(summary.totalBelumBayar)}
                foot={`${summary.totalLayanan} layanan aktif`}
              />
            </View>

            {/* Grafik Pendapatan Bulanan Sederhana */}
            {summary.pendapatanBulanan.length > 0 ? (
              <View style={styles.panel}>
                <Text style={styles.panelTitle}>Pendapatan Bulanan</Text>
                <View style={styles.chartWrap}>
                  {summary.pendapatanBulanan.slice(-6).map((item) => {
                    const pct = Math.max(6, Math.round((item.total / maxBar) * 100));
                    return (
                      <View key={item.bulan} style={styles.barCol}>
                        <Text style={styles.barTopLabel} numberOfLines={1}>
                          {item.total >= 1000
                            ? `${Math.round(item.total / 1000)}k`
                            : String(item.total)}
                        </Text>
                        <View style={styles.barTrack}>
                          <View style={[styles.barFill, { height: `${pct}%` }]} />
                        </View>
                        <Text style={styles.barLabel} numberOfLines={1}>
                          {item.bulan.slice(0, 3)}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </View>
            ) : null}

            {/* Pesanan Terbaru */}
            <View style={styles.panel}>
              <View style={styles.panelHead}>
                <Text style={styles.panelTitle}>Pesanan Terbaru</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Pesanan')}>
                  <Text style={styles.seeAll}>Lihat Semua</Text>
                </TouchableOpacity>
              </View>

              {summary.pesananTerbaru.length === 0 ? (
                <Text style={styles.emptyText}>Belum ada pesanan masuk.</Text>
              ) : (
                summary.pesananTerbaru.slice(0, 6).map((p) => (
                  <TouchableOpacity
                    key={p.id}
                    style={styles.orderRow}
                    onPress={() => navigation.navigate('Pesanan')}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={styles.orderNota}>
                        {p.nota} • {p.pelanggan.nama}
                      </Text>
                      <Text style={styles.orderSub}>
                        {p.layanan.nama} ({p.jumlah} {p.layanan.satuan}) •{' '}
                        {formatTanggal(p.tanggalMasuk)}
                      </Text>
                      <View style={styles.badgesRow}>
                        <StatusCucianBadge status={p.statusCucian} />
                        <StatusBayarBadge status={p.statusBayar} />
                      </View>
                    </View>
                    <Text style={styles.orderAmount}>
                      {formatRupiah(p.totalHarga)}
                    </Text>
                  </TouchableOpacity>
                ))
              )}
            </View>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({
  icon,
  iconBg,
  iconColor,
  label,
  value,
  foot,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  iconBg: string;
  iconColor: string;
  label: string;
  value: string;
  foot: string;
}) {
  return (
    <View style={styles.statCard}>
      <View style={styles.statTop}>
        <Text style={styles.statLabel}>{label}</Text>
        <View style={[styles.statIcon, { backgroundColor: iconBg }]}>
          <Ionicons name={icon} size={17} color={iconColor} />
        </View>
      </View>
      <Text style={styles.statValue} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
      <Text style={styles.statFoot}>{foot}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  content: {
    flexGrow: 1,
    backgroundColor: colors.background,
    paddingBottom: 28,
  },
  hero: {
    backgroundColor: colors.primary,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  eyebrow: {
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
  heroSub: {
    fontSize: 12,
    color: '#d9f2e3',
    marginTop: 2,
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
  loadingWrap: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  body: {
    padding: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 14,
  },
  statCard: {
    width: '48.4%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 13,
    ...shadow.card,
  },
  statTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
  },
  statLabel: {
    flex: 1,
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.textHeading,
    marginTop: 10,
  },
  statFoot: {
    fontSize: 10.5,
    color: colors.textLight,
    marginTop: 3,
  },
  panel: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 14,
    ...shadow.card,
  },
  panelHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  panelTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: colors.textHeading,
    marginBottom: 4,
  },
  seeAll: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  chartWrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 140,
    gap: 10,
    marginTop: 12,
  },
  barCol: {
    flex: 1,
    alignItems: 'center',
    height: '100%',
  },
  barTopLabel: {
    fontSize: 9.5,
    color: colors.textMuted,
    marginBottom: 4,
  },
  barTrack: {
    flex: 1,
    width: '65%',
    maxWidth: 28,
    justifyContent: 'flex-end',
    backgroundColor: colors.surfaceMuted,
    borderRadius: 6,
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: 6,
  },
  barLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textSecondary,
    marginTop: 6,
  },
  emptyText: {
    fontSize: 12.5,
    color: colors.textMuted,
    paddingVertical: 14,
    textAlign: 'center',
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    gap: 10,
  },
  orderNota: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.textHeading,
  },
  orderSub: {
    fontSize: 11.5,
    color: colors.textMuted,
    marginTop: 2,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 6,
  },
  orderAmount: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.primary,
  },
});
