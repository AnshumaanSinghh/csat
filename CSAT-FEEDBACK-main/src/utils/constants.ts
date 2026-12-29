/**
 * Color constants for the application
 * Following WCAG AA contrast guidelines
 */
export const COLORS = {
  // Star rating colors
  star: {
    unselected: '#dfdfdf',
    hover: '#FFA500',
    lowRating: '#ff5757',  // 1-3 stars
    highRating: '#00b359', // 4-5 stars
  },
  
  // UI colors
  primary: '#0066D6',
  success: '#00b359',
  warning: '#FFA500',
  warningText: '#8F5200', // Orange dark enough to read on white
  error: '#D32F2F',
  neutral: '#8E8E93',
  
  // Text colors
  text: {
    primary: '#000000',
    secondary: '#636368',
    disabled: '#C7C7CC',
    white: '#FFFFFF',
  },
  
  // Background colors
  background: {
    primary: '#FFFFFF',
    secondary: '#F2F2F7',
    overlay: 'rgba(0, 0, 0, 0.5)',
  },
  
  // Border colors
  border: {
    light: '#E5E5EA',
    medium: '#C7C7CC',
  },
} as const;

/**
 * Spacing constants following 8px grid system
 */
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

/**
 * Typography constants
 */
export const TYPOGRAPHY = {
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

/**
 * Border radius constants
 */
export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  round: 999,
} as const;

/**
 * Animation duration constants (in milliseconds)
 */
export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
} as const;

/**
 * Form validation constants
 */
export const VALIDATION = {
  maxCommentLength: 500,
  maxTags: 3,
  minRating: 1,
  maxRating: 5,
  lowRatingThreshold: 3,
} as const;

/**
 * Default tags available for selection
 */
export const DEFAULT_TAGS = ['Support', 'Quality', 'Delivery', 'Pricing', 'Service'] as const;

/**
 * Feedback options shown when rating is low (≤3)
 */
export const FEEDBACK_OPTIONS = [
  'Poor customer service',
  'Late delivery',
  'Product quality issues',
] as const;
