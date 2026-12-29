import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { AuthScreen } from '../screens/auth/AuthScreen';
import { LacakNotaScreen } from '../screens/auth/LacakNotaScreen';
import { colors } from '../theme/colors';
import { CustomerTabs } from './CustomerTabs';
import { StaffTabs } from './StaffTabs';
import type { AuthStackParamList } from './types';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();

function SplashLoading() {
  return (
    <View style={styles.splash}>
      <View style={styles.logoWrap}>
        <Ionicons name="water" size={34} color={colors.white} />
      </View>
      <Text style={styles.splashTitle}>Laundry Ceria</Text>
      <ActivityIndicator size="small" color={colors.white} style={{ marginTop: 18 }} />
    </View>
  );
}

export function RootNavigator() {
  const { isBootstrapping, role } = useAuth();

  if (isBootstrapping) {
    return <SplashLoading />;
  }

  if (role === 'pelanggan') {
    return <CustomerTabs />;
  }

  if (role === 'staf') {
    return <StaffTabs />;
  }

  return (
    <AuthStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '700' },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <AuthStack.Screen
        name="Auth"
        component={AuthScreen}
        options={{ headerShown: false }}
      />
      <AuthStack.Screen
        name="LacakNota"
        component={LacakNotaScreen}
        options={{ title: 'Lacak Nota' }}
      />
    </AuthStack.Navigator>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrap: {
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  splashTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: -0.5,
  },
});
