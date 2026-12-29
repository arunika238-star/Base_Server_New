import React, { useEffect, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  getDefaultApiBaseUrl,
  resetApiBaseUrl,
  resolveApiBaseUrl,
  updateApiBaseUrl,
} from '../config/apiConfig';
import { colors, radius, shadow } from '../theme/colors';
import { AppButton } from './AppButton';
import { AppInput } from './AppInput';

interface ServerUrlModalProps {
  visible: boolean;
  onClose: () => void;
  onSaved?: (newUrl: string) => void;
}

export function ServerUrlModal({ visible, onClose, onSaved }: ServerUrlModalProps) {
  const [url, setUrl] = useState('');
  const [defaultUrl, setDefaultUrl] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setError('');
    setDefaultUrl(getDefaultApiBaseUrl());
    resolveApiBaseUrl().then(setUrl);
  }, [visible]);

  const handleSave = async () => {
    const trimmed = url.trim().replace(/\/+$/, '');
    if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
      setError('URL harus diawali http:// atau https://');
      return;
    }
    setSaving(true);
    try {
      const saved = await updateApiBaseUrl(trimmed);
      onSaved?.(saved);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    try {
      const restored = await resetApiBaseUrl();
      setUrl(restored);
      onSaved?.(restored);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={styles.headerTitle}>
              <View style={styles.iconWrap}>
                <Ionicons name="server-outline" size={18} color={colors.primary} />
              </View>
              <Text style={styles.title}>Alamat Server API</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <Text style={styles.desc}>
            Sesuaikan jika menguji dari HP fisik (gunakan IP Wi-Fi komputer, misalnya{' '}
            <Text style={styles.code}>http://192.168.1.10:3000/api</Text>).
          </Text>

          <AppInput
            label="Base URL API"
            icon="link-outline"
            value={url}
            onChangeText={(val) => {
              setUrl(val);
              if (error) setError('');
            }}
            placeholder={defaultUrl}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            error={error}
          />

          <Text style={styles.hint}>Default otomatis: {defaultUrl}</Text>

          <View style={styles.actions}>
            <AppButton
              title="Reset Default"
              variant="secondary"
              onPress={handleReset}
              disabled={saving}
              style={{ flex: 1 }}
            />
            <AppButton
              title="Simpan URL"
              onPress={handleSave}
              loading={saving}
              style={{ flex: 1 }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 18,
    ...shadow.floating,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.textHeading,
  },
  closeBtn: {
    padding: 4,
  },
  desc: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
    marginBottom: 14,
  },
  code: {
    color: colors.primary,
    fontWeight: '700',
  },
  hint: {
    fontSize: 11,
    color: colors.textMuted,
    marginBottom: 16,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
});
