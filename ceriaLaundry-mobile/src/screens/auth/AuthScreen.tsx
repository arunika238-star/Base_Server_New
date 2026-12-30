import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton } from '../../components/AppButton';
import { AppInput } from '../../components/AppInput';
import { ServerUrlModal } from '../../components/ServerUrlModal';
import { resolveApiBaseUrl } from '../../config/apiConfig';
import { useAuth } from '../../context/AuthContext';
import type { AuthStackParamList } from '../../navigation/types';
import { colors, radius, shadow } from '../../theme/colors';
import type { AppUserRole } from '../../types/laundry';
import { ambilPesanError } from '../../utils/format';

type Props = NativeStackScreenProps<AuthStackParamList, 'Auth'>;
type AuthMode = 'login' | 'register';

export function AuthScreen({ navigation }: Props) {
  const { signInPelanggan, signUpPelanggan, signInStaf, signUpStaf } = useAuth();

  const [roleTab, setRoleTab] = useState<AppUserRole>('pelanggan');
  const [mode, setMode] = useState<AuthMode>('login');

  // Shared fields
  const [nama, setNama] = useState('');
  const [password, setPassword] = useState('');

  // Pelanggan fields
  const [telepon, setTelepon] = useState('');
  const [alamat, setAlamat] = useState('');

  // Staf fields
  const [username, setUsername] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [serverModalVisible, setServerModalVisible] = useState(false);
  const [activeApiUrl, setActiveApiUrl] = useState('');

  useEffect(() => {
    resolveApiBaseUrl().then(setActiveApiUrl);
  }, []);

  const switchRole = (next: AppUserRole) => {
    if (next === roleTab) return;
    setRoleTab(next);
    setErrorMsg('');
  };

  const switchMode = (next: AuthMode) => {
    if (next === mode) return;
    setMode(next);
    setErrorMsg('');
  };

  const handleSubmit = async () => {
    setErrorMsg('');

    if (roleTab === 'pelanggan') {
      const telClean = telepon.replace(/[^\d+]/g, '').trim();
      if (mode === 'register' && !nama.trim()) {
        setErrorMsg('Nama lengkap wajib diisi.');
        return;
      }
      if (telClean.length < 8) {
        setErrorMsg('Masukkan nomor telepon yang valid (minimal 8 digit).');
        return;
      }
      if (mode === 'register' && !alamat.trim()) {
        setErrorMsg('Alamat penjemputan/pengantaran wajib diisi.');
        return;
      }
      if (password.length < (mode === 'register' ? 6 : 1)) {
        setErrorMsg(
          mode === 'register'
            ? 'Kata sandi minimal 6 karakter.'
            : 'Kata sandi wajib diisi.'
        );
        return;
      }

      setSubmitting(true);
      try {
        if (mode === 'login') {
          await signInPelanggan(telClean, password);
        } else {
          await signUpPelanggan(nama.trim(), telClean, alamat.trim(), password);
        }
      } catch (err) {
        setErrorMsg(ambilPesanError(err));
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Staf / Owner
    const userClean = username.trim().toLowerCase();
    if (mode === 'register' && !nama.trim()) {
      setErrorMsg('Nama lengkap wajib diisi.');
      return;
    }
    if (userClean.length < 3) {
      setErrorMsg('Username minimal 3 karakter.');
      return;
    }
    if (password.length < (mode === 'register' ? 6 : 1)) {
      setErrorMsg(
        mode === 'register'
          ? 'Kata sandi minimal 6 karakter.'
          : 'Kata sandi wajib diisi.'
      );
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await signInStaf(userClean, password);
      } else {
        await signUpStaf(nama.trim(), userClean, password);
      }
    } catch (err) {
      setErrorMsg(ambilPesanError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header Hijau Laundry Ceria */}
          <View style={styles.hero}>
            <View style={styles.heroTopRow}>
              <View style={styles.brandRow}>
                <View style={styles.brandIcon}>
                  <Ionicons name="water" size={22} color={colors.white} />
                </View>
                <View>
                  <Text style={styles.brandName}>
                    Laundry <Text style={styles.brandAccent}>Ceria</Text>
                  </Text>
                  <Text style={styles.brandTag}>MOBILE APP</Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => setServerModalVisible(true)}
                style={styles.settingsBtn}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="settings-outline" size={19} color={colors.white} />
              </TouchableOpacity>
            </View>

            <Text style={styles.heroTitle}>
              {roleTab === 'pelanggan'
                ? 'Cucian bersih, praktis dari genggaman'
                : 'Kelola operasional laundry lebih cepat'}
            </Text>
            <Text style={styles.heroSub}>
              {roleTab === 'pelanggan'
                ? 'Pesan antar-jemput, pantau progres cucian, dan cek nota langsung dari HP.'
                : 'Pantau pesanan, perbarui status cucian, dan kelola data pelanggan real-time.'}
            </Text>
          </View>

          {/* Form Card */}
          <View style={styles.card}>
            {/* Switcher Role */}
            <View style={styles.roleSwitcher}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => switchRole('pelanggan')}
                style={[styles.roleTab, roleTab === 'pelanggan' && styles.roleTabActive]}
              >
                <Ionicons
                  name="person-outline"
                  size={15}
                  color={roleTab === 'pelanggan' ? colors.primary : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.roleTabText,
                    roleTab === 'pelanggan' && styles.roleTabTextActive,
                  ]}
                >
                  Pelanggan
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => switchRole('staf')}
                style={[styles.roleTab, roleTab === 'staf' && styles.roleTabActive]}
              >
                <Ionicons
                  name="shield-checkmark-outline"
                  size={15}
                  color={roleTab === 'staf' ? colors.primary : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.roleTabText,
                    roleTab === 'staf' && styles.roleTabTextActive,
                  ]}
                >
                  Staf / Owner
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.formTitle}>
              {mode === 'login' ? 'Masuk ke Akun' : 'Daftar Akun Baru'}
            </Text>
            <Text style={styles.formSub}>
              {roleTab === 'pelanggan'
                ? mode === 'login'
                  ? 'Gunakan nomor telepon dan kata sandi Anda.'
                  : 'Lengkapi data untuk mulai memesan layanan laundry.'
                : mode === 'login'
                ? 'Masuk menggunakan username dan kata sandi staf.'
                : 'Buat akun staf/owner baru di server.'}
            </Text>

            {errorMsg ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle-outline" size={17} color={colors.danger} />
                <Text style={styles.errorBoxText}>{errorMsg}</Text>
              </View>
            ) : null}

            {mode === 'register' ? (
              <AppInput
                label="Nama Lengkap"
                icon="person-outline"
                placeholder="Contoh: Budi Santoso"
                value={nama}
                onChangeText={setNama}
                autoCapitalize="words"
              />
            ) : null}

            {roleTab === 'pelanggan' ? (
              <>
                <AppInput
                  label="Nomor Telepon"
                  icon="call-outline"
                  placeholder="Contoh: 081234567890"
                  value={telepon}
                  onChangeText={setTelepon}
                  keyboardType="phone-pad"
                  autoCapitalize="none"
                />
                {mode === 'register' ? (
                  <AppInput
                    label="Alamat Lengkap"
                    icon="location-outline"
                    placeholder="Contoh: Jl. Merdeka No. 10"
                    value={alamat}
                    onChangeText={setAlamat}
                  />
                ) : null}
              </>
            ) : (
              <AppInput
                label="Username"
                icon="at-outline"
                placeholder="Contoh: admin"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
              />
            )}

            <AppInput
              label="Kata Sandi"
              icon="lock-closed-outline"
              placeholder={mode === 'register' ? 'Minimal 6 karakter' : 'Masukkan kata sandi'}
              value={password}
              onChangeText={setPassword}
              isPassword
              autoCapitalize="none"
            />

            <AppButton
              title={mode === 'login' ? 'Masuk Sekarang' : 'Buat Akun'}
              icon={mode === 'login' ? 'log-in-outline' : 'person-add-outline'}
              onPress={handleSubmit}
              loading={submitting}
              style={{ marginTop: 6 }}
            />

            {/* Ganti Login <-> Register */}
            <View style={styles.switchRow}>
              <Text style={styles.switchText}>
                {mode === 'login' ? 'Belum punya akun?' : 'Sudah punya akun?'}
              </Text>
              <TouchableOpacity onPress={() => switchMode(mode === 'login' ? 'register' : 'login')}>
                <Text style={styles.switchLink}>
                  {mode === 'login' ? ' Daftar di sini' : ' Masuk di sini'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Tombol Lacak Nota Publik */}
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>ATAU</Text>
              <View style={styles.dividerLine} />
            </View>

            <AppButton
              title="Lacak Nota Tanpa Login"
              icon="search-outline"
              variant="ghost"
              onPress={() => navigation.navigate('LacakNota')}
            />

            {roleTab === 'staf' && mode === 'login' ? (
              <Text style={styles.demoHint}>Akun default server: admin / admin123</Text>
            ) : null}

            <TouchableOpacity
              onPress={() => setServerModalVisible(true)}
              style={styles.serverChip}
            >
              <Ionicons name="server-outline" size={12} color={colors.textMuted} />
              <Text numberOfLines={1} style={styles.serverChipText}>
                Server: {activeApiUrl || 'Memuat...'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <ServerUrlModal
        visible={serverModalVisible}
        onClose={() => setServerModalVisible(false)}
        onSaved={(newUrl) => setActiveApiUrl(newUrl)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.primaryDark,
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: colors.background,
  },
  hero: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 38,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: -0.5,
  },
  brandAccent: {
    color: '#b7f0cf',
  },
  brandTag: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#d4f1df',
    marginTop: 1,
  },
  settingsBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.white,
    lineHeight: 28,
    letterSpacing: -0.4,
  },
  heroSub: {
    fontSize: 12.5,
    lineHeight: 18,
    color: '#d9f2e3',
    marginTop: 6,
  },
  card: {
    backgroundColor: colors.surface,
    marginHorizontal: 16,
    marginTop: -22,
    marginBottom: 24,
    borderRadius: radius.xl,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  roleSwitcher: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 4,
    marginBottom: 18,
    gap: 6,
  },
  roleTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: radius.sm,
  },
  roleTabActive: {
    backgroundColor: colors.white,
    ...shadow.card,
  },
  roleTabText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  roleTabTextActive: {
    color: colors.primary,
  },
  formTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.textHeading,
    letterSpacing: -0.3,
  },
  formSub: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 4,
    marginBottom: 16,
    lineHeight: 17,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: colors.dangerBg,
    borderWidth: 1,
    borderColor: '#fad2cf',
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 14,
  },
  errorBoxText: {
    flex: 1,
    fontSize: 12,
    color: colors.danger,
    lineHeight: 17,
    fontWeight: '500',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  switchText: {
    fontSize: 12.5,
    color: colors.textSecondary,
  },
  switchLink: {
    fontSize: 12.5,
    color: colors.primary,
    fontWeight: '700',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.divider,
  },
  dividerText: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.textLight,
    letterSpacing: 1.2,
  },
  demoHint: {
    textAlign: 'center',
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 12,
  },
  serverChip: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
    alignSelf: 'center',
    maxWidth: '100%',
  },
  serverChipText: {
    fontSize: 10.5,
    color: colors.textMuted,
  },
});
