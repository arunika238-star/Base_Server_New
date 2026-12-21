/**
 * Token desain Laundry Ceria (selaras dengan versi Web di frontend/src/style.css).
 */
export const colors = {
  // Brand & Accent
  primary: '#16845b',
  primaryDark: '#0e704c',
  primaryLight: '#eaf7f0',
  primarySoft: '#e6f6ee',
  primaryBorder: '#cce7d7',

  // Surfaces
  background: '#f6f8f7',
  surface: '#ffffff',
  surfaceMuted: '#f7faf8',
  border: '#e9efeb',
  borderInput: '#e4ebe6',
  divider: '#edf2ee',

  // Text
  text: '#24352e',
  textHeading: '#24392e',
  textSecondary: '#65746b',
  textMuted: '#8a9890',
  textLight: '#a0ada5',

  // Status
  success: '#138455',
  successBg: '#e9f7ef',
  warning: '#c88937',
  warningBg: '#fff5e7',
  info: '#4f78c4',
  infoBg: '#eef4ff',
  danger: '#c94a4a',
  dangerBg: '#fff0ef',
  purple: '#9573d0',
  purpleBg: '#f4efff',

  white: '#ffffff',
  overlay: 'rgba(19, 37, 28, 0.48)',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const radius = {
  sm: 8,
  md: 10,
  lg: 12,
  xl: 16,
  pill: 999,
} as const;

export const shadow = {
  card: {
    shadowColor: '#173828',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  floating: {
    shadowColor: '#10251b',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 16,
    elevation: 6,
  },
} as const;
