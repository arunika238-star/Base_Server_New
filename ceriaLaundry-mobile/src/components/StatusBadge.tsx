import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../theme/colors';
import type { StatusBayar, StatusCucian } from '../types/laundry';
import { labelStatusBayar, labelStatusCucian } from '../utils/format';

type Tone = 'success' | 'warning' | 'info' | 'danger' | 'neutral';

export function Badge({ label, tone = 'neutral' }: { label: string; tone?: Tone }) {
  const palette = TONE_STYLES[tone];
  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <Text style={[styles.text, { color: palette.fg }]}>{label}</Text>
    </View>
  );
}

export function StatusCucianBadge({ status }: { status: StatusCucian }) {
  const tone: Tone =
    status === 'selesai' || status === 'siap_diambil'
      ? 'success'
      : status === 'dicuci' || status === 'disetrika'
      ? 'info'
      : 'warning';
  return <Badge label={labelStatusCucian(status)} tone={tone} />;
}

export function StatusBayarBadge({ status }: { status: StatusBayar }) {
  return (
    <Badge
      label={labelStatusBayar(status)}
      tone={status === 'lunas' ? 'success' : 'danger'}
    />
  );
}

const TONE_STYLES: Record<Tone, { bg: string; fg: string }> = {
  success: { bg: colors.successBg, fg: colors.success },
  warning: { bg: colors.warningBg, fg: colors.warning },
  info: { bg: colors.infoBg, fg: colors.info },
  danger: { bg: colors.dangerBg, fg: colors.danger },
  neutral: { bg: colors.surfaceMuted, fg: colors.textSecondary },
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
  },
});
