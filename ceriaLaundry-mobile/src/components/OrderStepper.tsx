import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import type { StatusCucian } from '../types/laundry';
import { DAFTAR_STATUS_CUCIAN } from '../utils/format';

export function OrderStepper({ status }: { status: StatusCucian }) {
  const currentIndex = DAFTAR_STATUS_CUCIAN.findIndex((item) => item.value === status);

  return (
    <View style={styles.container}>
      {DAFTAR_STATUS_CUCIAN.map((step, index) => {
        const isDone = index <= currentIndex;
        const isCurrent = index === currentIndex;
        const isLast = index === DAFTAR_STATUS_CUCIAN.length - 1;

        return (
          <View key={step.value} style={styles.stepWrap}>
            <View style={styles.lineRow}>
              <View
                style={[
                  styles.connector,
                  index === 0 && styles.invisible,
                  index <= currentIndex ? styles.connectorActive : null,
                ]}
              />
              <View
                style={[
                  styles.dot,
                  isDone && styles.dotDone,
                  isCurrent && styles.dotCurrent,
                ]}
              >
                {isDone ? (
                  <Ionicons name="checkmark" size={10} color={colors.white} />
                ) : null}
              </View>
              <View
                style={[
                  styles.connector,
                  isLast && styles.invisible,
                  index < currentIndex ? styles.connectorActive : null,
                ]}
              />
            </View>
            <Text
              numberOfLines={2}
              style={[
                styles.label,
                isDone && styles.labelDone,
                isCurrent && styles.labelCurrent,
              ]}
            >
              {step.label.replace('Sedang ', '')}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: 8,
  },
  stepWrap: {
    flex: 1,
    alignItems: 'center',
  },
  lineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  connector: {
    flex: 1,
    height: 2,
    backgroundColor: colors.border,
  },
  connectorActive: {
    backgroundColor: colors.primary,
  },
  invisible: {
    opacity: 0,
  },
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#dce5df',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotDone: {
    backgroundColor: colors.primary,
  },
  dotCurrent: {
    borderWidth: 2,
    borderColor: '#b7e7cc',
  },
  label: {
    fontSize: 9,
    fontWeight: '600',
    color: colors.textLight,
    textAlign: 'center',
    marginTop: 5,
    paddingHorizontal: 1,
  },
  labelDone: {
    color: colors.primaryDark,
  },
  labelCurrent: {
    fontWeight: '800',
    color: colors.primary,
  },
});
