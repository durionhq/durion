/**
 * Design tokens for Durion brand
 */

export const colors = {
  // Primary brand color - used sparingly for breaking news, links, highlights
  primary: '#9e2a2b',
  primaryDark: '#7a1f20',
  primaryLight: '#c63c3d',

  // Base color - text, headers, navigation
  base: '#181818',

  // Backgrounds
  background: '#ffffff',
  backgroundAlt: '#f5f5f5',
  backgroundCard: '#fafafa',

  // Neutral palette
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#eeeeee',
    300: '#e0e0e0',
    400: '#bdbdbd',
    500: '#9e9e9e',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },

  // Semantic colors
  success: '#2e7d32',
  warning: '#f57c00',
  error: '#c62828',
  info: '#1565c0',
};

export const typography = {
  // Headlines: Serif font with authority
  headlineFamily: '"Georgia", "Garamond", serif',
  headlineWeights: {
    regular: 400,
    bold: 700,
  },

  // Body text: Clean sans-serif optimized for reading
  bodyFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
  bodyWeights: {
    regular: 400,
    semibold: 600,
    bold: 700,
  },

  // Line heights for readability
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2,
  },
};

export const spacing = {
  // Container widths
  containerMaxWidth: '1200px',
  articleMaxWidth: '780px',
  navHeight: '64px',
};

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
};
