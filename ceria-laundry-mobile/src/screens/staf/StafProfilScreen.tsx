import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { AppButton } from '../../components/AppButton';
import { AppInput } from '../../components/AppInput';
import { ServerUrlModal } from '../../components/ServerUrlModal';
import { useAuth } from '../../context/AuthContext';
import { updateProfileStaf } from '../../services/authService';
import { colors, radius, shadow } from '../../theme/colors';
import { ambilPesanError, getInitials } from '../../utils/format';

export function StafProfilScreen() {
  const { staf, setStafState, signOut } = useAuth();
  const [nama, setNama] = useState(staf?.nama || '');
  const [passwordBaru, setPasswordBaru] = useState('');
  const [saving, setSaving] = useState(false);
  const [serverModal, setServerModal] = useState(false);

  const handleSave = async () => {
    if (!nama.trim()) {
      Alert.alert('Validasi', 'Nama wajib diisi.');
      return;
    }
    if (passwordBaru && passwordBaru.length < 6) {
      Alert.alert('Validasi', 'Password baru minimal 6 karakter.');
      return;
    }
    setSaving(true);
    try {
      const updated = await updateProfileStaf(nama.trim(), passwordBaru || undefined);
      setStafState(updated);
      setPasswordBaru('');
      Alert.alert('Berhasil', 'Profil staf berhasil diperbarui.');
    } catch (err) {
      Alert.alert('Gagal menyimpan', ambilPesanError(err));
    } finally {
      setSaving(false);
    }
  };

  const confirmLogout = () => {
    Alert.alert('Keluar Akun?', 'Anda perlu login kembali untuk mengakses panel staf.', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: () => signOut() },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(staf?.nama)}</Text>
          </View>
          <Text style={styles.name}>{staf?.nama}</Text>
          <Text style={styles.username}>@{staf?.username}</Text>
          <View style={styles.rolePill}>
            <Text style={styles.roleText}>
              {staf?.role === 'owner' ? 'OWNER' : 'STAF'}
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Edit Profil</Text>
          <AppInput
            label="Nama Lengkap"
            icon="person-outline"
            value={nama}
            onChangeText={setNama}
          />
          <AppInput
            label="Password Baru (opsional)"
            icon="lock-closed-outline"
            value={passwordBaru}
            onChangeText={setPasswordBaru}
            placeholder="Kosongkan jika tidak mengganti"
            isPassword
          />
          <AppButton
            title="Simpan Perubahan"
            icon="save-outline"
            onPress={handleSave}
            loading={saving}
          />
        </View>

        <AppButton
          title="Pengaturan Alamat Server API"
          icon="server-outline"
          variant="secondary"
          onPress={() => setServerModal(true)}
        />
        <AppButton
          title="Keluar (Logout)"
          icon="log-out-outline"
          variant="danger"
          onPress={confirmLogout}
          style={{ marginTop: 10 }}
        />
      </ScrollView>

      <ServerUrlModal visible={serverModal} onClose={() => setServerModal(false)} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  profileCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    alignItems: 'center',
    marginBottom: 14,
    ...shadow.card,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  avatarText: {
    color: colors.white,
    fontSize: 24,
    fontWeight: '800',
  },
  name: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.textHeading,
  },
  username: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  rolePill: {
    marginTop: 10,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  roleText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: colors.primaryDark,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 14,
    ...shadow.card,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.textHeading,
    marginBottom: 14,
  },
});
