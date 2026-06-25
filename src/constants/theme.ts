export const COLORS = {
  // Deep Dark Palette
  background: '#0B0F19', // Deep navy black
  surface: '#151D30',    // Dark grey-blue card surface
  surfaceElevated: '#1E293B', // Slightly lighter for active elements
  
  // Brand Colors
  primary: '#6366F1',     // Vibrant Indigo
  primaryLight: '#818CF8',
  primaryDark: '#4F46E5',
  
  // Priority Colors (curated, modern HSL-like colors)
  priority: {
    high: {
      bg: '#FEE2E2',      // Soft red
      text: '#EF4444',    // Bright red
      border: '#FCA5A5',
    },
    medium: {
      bg: '#FEF3C7',    // Soft amber
      text: '#F59E0B',  // Amber
      border: '#FDE68A',
    },
    low: {
      bg: '#D1FAE5',      // Soft emerald
      text: '#10B981',    // Emerald
      border: '#A7F3D0',
    },
  },
  
  // Status Colors
  status: {
    pending: '#3B82F6',         // Blue text/icon
    completed: '#10B981',       // Emerald text/icon
    pendingBg: '#1E3A5F',       // Solid dark-blue bg for pending badge
    pendingBorder: '#3B82F6',   // Blue border
    completedBg: '#0D3B2E',     // Solid dark-green bg for done badge
    completedBorder: '#10B981', // Emerald border
  },

  // Completed Card Surface
  completedCard: '#12192A',     // Slightly shifted surface for done cards

  // UI Neutrals
  textPrimary: '#F8FAFC',   // Crisp white/grey
  textSecondary: '#94A3B8', // Muted slate grey
  textMuted: '#64748B',     // Dark slate
  border: '#334155',        // Slate border
  borderLight: '#1E293B',
  white: '#FFFFFF',
  danger: '#EF4444',
  success: '#10B981',
  overlay: 'rgba(0, 0, 0, 0.5)',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const BORDER_RADIUS = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  round: 9999,
};

export const SHADOWS = {
  sm: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  },
  md: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 5.0,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 10.0,
    elevation: 8,
  },
};

export const FONTS = {
  bold: 'Montserrat-Bold',
  semiBold: 'Montserrat-SemiBold',
  medium: 'Montserrat-Medium',
  regular: 'Montserrat-Regular',
};

export const TYPOGRAPHY = {
  h1: {
    fontFamily: FONTS.bold,
    fontSize: 28,
    color: COLORS.textPrimary,
    letterSpacing: -0.5,
  },
  h2: {
    fontFamily: FONTS.semiBold,
    fontSize: 20,
    color: COLORS.textPrimary,
    letterSpacing: -0.3,
  },
  h3: {
    fontFamily: FONTS.semiBold,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  body: {
    fontFamily: FONTS.regular,
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  bodySm: {
    fontFamily: FONTS.regular,
    fontSize: 13,
    color: COLORS.textMuted,
    lineHeight: 18,
  },
  label: {
    fontFamily: FONTS.semiBold,
    fontSize: 12,
    color: COLORS.textPrimary,
    textTransform: 'uppercase' as const,
    letterSpacing: 0.8,
  },
  button: {
    fontFamily: FONTS.semiBold,
    fontSize: 15,
    color: COLORS.white,
    letterSpacing: 0.2,
  },
};
