// Falaj Color Palette
export const Colors = {
    // Primary brand colors
    cream: '#FFFBDE',
    mint: '#90D1CA',
    primary: '#129990',
    deepTeal: '#096B68',

    // Extended palette
    white: '#FFFFFF',
    lightMint: '#E8F5F3',
    softTeal: '#A8DCD8',
    darkText: '#1A3C3B',
    grayText: '#5A7A79',
    lightGray: '#F5F5F5',

    // Status colors
    success: '#4CAF50',
    warning: '#FFC107',
    error: '#E53935',

    // Shadows and overlays
    shadow: 'rgba(9, 107, 104, 0.08)',
    overlay: 'rgba(0, 0, 0, 0.3)',

    // Gradient colors for background
    gradientStart: '#E8F6F4',
    gradientMiddle: '#F5FCFB',
    gradientEnd: '#FFFBDE',
} as const;

export type ColorName = keyof typeof Colors;
export default Colors;
