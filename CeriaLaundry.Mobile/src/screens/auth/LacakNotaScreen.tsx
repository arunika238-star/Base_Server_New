import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppButton } from '../../components/AppButton';
import { AppInput } from '../../components/AppInput';
import { OrderStepper } from '../../components/OrderStepper';
import { StatusBayarBadge, StatusCucianBadge } from '../../components/StatusBadge';
import { lacakNota } from '../../services/authService';
import { colors, radius, shadow } from '../../theme/colors';
import type { LacakNotaResult } from '../../types/laundry';
import { ambilPesanError, formatRupiah, formatTanggal } from '../../utils/format';

export function LacakNotaScreen() {
  const [notaInput, setNotaInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<LacakNotaResult | null>(null);

  const handleTrack = async () => {
    const cleaned = notaInput.trim().toUpperCase();
    setErrorMsg('');
    setResult(null);

    if (!/^CL-\d{4,}$/.test(cleaned)) {
      setErrorMsg('Format nota tidak valid. Contoh yang benar: CL-0001');
      return;
    }

    setLoading(true);
    try {
      const data = await lacakNota(cleaned);
      setResult(data);
    } catch (err) {
      setErrorMsg(ambilPesanError(err, 'Nota tidak ditemukan'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.searchCard}>
          <View style={styles.iconCircle}>
            <Ionicons name="receipt-outline" size={24} color={colors.primary} />
          </View>
          <Text style={styles.title}>Cek Status Cucian</Text>
          <Text style={styles.subtitle}>
            Masukkan nomor nota yang tertera pada struk Laundry Ceria untuk melihat
            progres pengerjaan secara langsung.
          </Text>

          <AppInput
            label="Nomor Nota"
            icon="barcode-outline"
            placeholder="Contoh: CL-0001"
            value={notaInput}
            onChangeText={(val) => {
              setNotaInput(val.toUpperCase());
              if (errorMsg) setErrorMsg('');
            }}
            autoCapitalize="characters"
            autoCorrect={false}
            returnKeyType="search"
            onSubmitEditing={handleTrack}
          />

          <AppButton
            title="Lacak Sekarang"
            icon="search-outline"
            onPress={handleTrack}
            loading={loading}
          />

          {errorMsg ? (
            <View style={styles.errorBox}>
              <Ionicons name="alert-circle-outline" size={17} color={colors.danger} />
              <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
          ) : null}
        </View>

        {result ? (
          <View style={styles.resultCard}>
            <View style={styles.resultHead}>
              <View>
                <Text style={styles.notaLabel}>NOMOR NOTA</Text>
                <Text style={styles.notaValue}>{result.nota}</Text>
              </View>
              <View style={styles.badgesCol}>
                <StatusCucianBadge status={result.statusCucian} />
                <StatusBayarBadge status={result.statusBayar} />
              </View>
            </View>

            <View style={styles.stepperBox}>
              <OrderStepper status={result.statusCucian} />
            </View>

            <View style={styles.infoGrid}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Layanan</Text>
                <Text style={styles.infoValue}>{result.layanan}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Jumlah</Text>
                <Text style={styles.infoValue}>
                  {result.jumlah} {result.satuan}
                </Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Tanggal Masuk</Text>
                <Text style={styles.infoValue}>{formatTanggal(result.tanggalMasuk)}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Estimasi Selesai</Text>
                <Text style={styles.infoValue}>
                  {formatTanggal(result.estimasiSelesai)}
                </Text>
              </View>
            </View>

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Biaya</Text>
              <Text style={styles.totalValue}>{formatRupiah(result.totalHarga)}</Text>
            </View>
          </View>
        ) : (
          <View style={styles.tipCard}>
            <Ionicons name="information-circle-outline" size={18} color={colors.primary} />
            <Text style={styles.tipText}>
              Tip: Coba masukkan nomor nota awal dari database seperti{' '}
              <Text style={styles.tipBold}>CL-0001</Text> sampai{' '}
              <Text style={styles.tipBold}>CL-0005</Text>.
            </Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  searchCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.textHeading,
  },
  subtitle: {
    fontSize: 12.5,
    color: colors.textSecondary,
    lineHeight: 18,
    marginTop: 4,
    marginBottom: 16,
  },
  errorBox: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.dangerBg,
    borderWidth: 1,
    borderColor: '#fad2cf',
    borderRadius: radius.sm,
    padding: 11,
  },
  errorText: {
    flex: 1,
    fontSize: 12,
    color: colors.danger,
  },
  resultCard: {
    marginTop: 16,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    ...shadow.card,
  },
  resultHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  notaLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: colors.textMuted,
  },
  notaValue: {
    fontSize: 21,
    fontWeight: '800',
    color: colors.primary,
    marginTop: 2,
  },
  badgesCol: {
    alignItems: 'flex-end',
    gap: 6,
  },
  stepperBox: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingTop: 14,
    rowGap: 14,
  },
  infoItem: {
    width: '50%',
  },
  infoLabel: {
    fontSize: 11,
    color: colors.textMuted,
  },
  infoValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textHeading,
    marginTop: 3,
  },
  totalRow: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  totalValue: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.primary,
  },
  tipCard: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: radius.md,
    padding: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: colors.primaryDark,
  },
  tipBold: {
    fontWeight: '800',
  },
});
