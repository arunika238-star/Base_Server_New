import { useAutoRefresh } from '../../hooks/useAutoRefresh';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { AppButton } from '../../components/AppButton';
import type { CustomerTabParamList } from '../../navigation/types';
import { fetchLayanan } from '../../services/layananService';
import { colors, radius, shadow } from '../../theme/colors';
import type { Layanan } from '../../types/laundry';
import { ambilPesanError, formatRupiah } from '../../utils/format';

type Nav = BottomTabNavigationProp<CustomerTabParamList, 'Layanan'>;

const ICON_BG = [colors.primarySoft, colors.infoBg, colors.warningBg, colors.purpleBg];
const ICON_FG = [colors.primary, colors.info, colors.warning, colors.purple];
const ICONS: Array<keyof typeof Ionicons.glyphMap> = [
  'water-outline',
  'sparkles-outline',
  'shirt-outline',
  'flash-outline',
];

export function KatalogLayananScreen() {
  const navigation = useNavigation<Nav>();
  const [list, setList] = useState<Layanan[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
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

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => loadData(true)}
          colors={[colors.primary]}
        />
      }
    >
      <Text style={styles.heading}>Daftar Layanan Laundry Ceria</Text>
      <Text style={styles.sub}>
        Pilih layanan sesuai kebutuhan Anda lalu tekan Pesan Sekarang.
      </Text>

      {list.map((item, idx) => {
        const i = idx % 4;
        return (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={[styles.iconWrap, { backgroundColor: ICON_BG[i] }]}>
                <Ionicons name={ICONS[i]} size={24} color={ICON_FG[i]} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.nama}</Text>
                <View style={styles.estRow}>
                  <Ionicons name="time-outline" size={13} color={colors.textMuted} />
                  <Text style={styles.estText}>
                    Estimasi {item.estimasiHari} hari
                  </Text>
                </View>
              </View>
            </View>

            {item.deskripsi ? <Text style={styles.desc}>{item.deskripsi}</Text> : null}

            <View style={styles.cardFoot}>
              <View>
                <Text style={styles.price}>{formatRupiah(item.harga)}</Text>
                <Text style={styles.unit}>
                  per {item.perJumlah > 1 ? `${item.perJumlah} ` : ''}
                  {item.satuan}
                </Text>
              </View>
              <AppButton
                title="Pesan Sekarang"
                variant="ghost"
                icon="add-outline"
                onPress={() => navigation.navigate('Pesan', { layananId: item.id })}
                style={{ height: 40, paddingHorizontal: 14 }}
              />
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  heading: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.textHeading,
  },
  sub: {
    fontSize: 12.5,
    color: colors.textMuted,
    marginTop: 4,
    marginBottom: 14,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 12,
    ...shadow.card,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.textHeading,
  },
  estRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 3,
  },
  estText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  desc: {
    fontSize: 12.5,
    color: colors.textSecondary,
    lineHeight: 18,
    marginTop: 10,
  },
  cardFoot: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.primary,
  },
  unit: {
    fontSize: 11,
    color: colors.textMuted,
  },
});
