import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { BuatPesananScreen } from '../screens/pelanggan/BuatPesananScreen';
import { KatalogLayananScreen } from '../screens/pelanggan/KatalogLayananScreen';
import { PelangganHomeScreen } from '../screens/pelanggan/PelangganHomeScreen';
import { PelangganProfilScreen } from '../screens/pelanggan/PelangganProfilScreen';
import { colors } from '../theme/colors';
import type { CustomerTabParamList } from './types';

const Tab = createBottomTabNavigator<CustomerTabParamList>();

export function CustomerTabs() {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, 6);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '800' },
        headerShadowVisible: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 54 + bottomPad,
          paddingBottom: bottomPad,
          paddingTop: 5,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
        },
        tabBarIcon: ({ color, size, focused }) => {
          let name: keyof typeof Ionicons.glyphMap = 'home-outline';
          if (route.name === 'Beranda') name = focused ? 'home' : 'home-outline';
          else if (route.name === 'Pesan')
            name = focused ? 'add-circle' : 'add-circle-outline';
          else if (route.name === 'Layanan')
            name = focused ? 'sparkles' : 'sparkles-outline';
          else if (route.name === 'Profil')
            name = focused ? 'person' : 'person-outline';
          return <Ionicons name={name} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Beranda"
        component={PelangganHomeScreen}
        options={{ headerShown: false, title: 'Pesanan' }}
      />
      <Tab.Screen
        name="Pesan"
        component={BuatPesananScreen}
        options={{ title: 'Buat Pesanan' }}
      />
      <Tab.Screen
        name="Layanan"
        component={KatalogLayananScreen}
        options={{ title: 'Layanan' }}
      />
      <Tab.Screen
        name="Profil"
        component={PelangganProfilScreen}
        options={{ title: 'Profil' }}
      />
    </Tab.Navigator>
  );
}
