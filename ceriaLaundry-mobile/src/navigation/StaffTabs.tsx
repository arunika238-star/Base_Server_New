import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StafDashboardScreen } from '../screens/staf/StafDashboardScreen';
import { StafLayananScreen } from '../screens/staf/StafLayananScreen';
import { StafPelangganScreen } from '../screens/staf/StafPelangganScreen';
import { StafPesananScreen } from '../screens/staf/StafPesananScreen';
import { StafProfilScreen } from '../screens/staf/StafProfilScreen';
import { colors } from '../theme/colors';
import type { StaffTabParamList } from './types';

const Tab = createBottomTabNavigator<StaffTabParamList>();

export function StaffTabs() {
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
          fontSize: 10.5,
          fontWeight: '700',
        },
        tabBarIcon: ({ color, size, focused }) => {
          let name: keyof typeof Ionicons.glyphMap = 'grid-outline';
          if (route.name === 'Dashboard') name = focused ? 'grid' : 'grid-outline';
          else if (route.name === 'Pesanan')
            name = focused ? 'receipt' : 'receipt-outline';
          else if (route.name === 'Pelanggan')
            name = focused ? 'people' : 'people-outline';
          else if (route.name === 'Layanan')
            name = focused ? 'sparkles' : 'sparkles-outline';
          else if (route.name === 'Profil')
            name = focused ? 'person' : 'person-outline';
          return <Ionicons name={name} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={StafDashboardScreen}
        options={{ headerShown: false, title: 'Dashboard' }}
      />
      <Tab.Screen
        name="Pesanan"
        component={StafPesananScreen}
        options={{ title: 'Pesanan' }}
      />
      <Tab.Screen
        name="Pelanggan"
        component={StafPelangganScreen}
        options={{ title: 'Pelanggan' }}
      />
      <Tab.Screen
        name="Layanan"
        component={StafLayananScreen}
        options={{ title: 'Layanan' }}
      />
      <Tab.Screen
        name="Profil"
        component={StafProfilScreen}
        options={{ title: 'Profil' }}
      />
    </Tab.Navigator>
  );
}
