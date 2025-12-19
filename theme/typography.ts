import { TextStyle } from 'react-native';

// Typography styles for Arabic RTL design
export const Typography: Record<string, TextStyle> = {
    // Headers
    h1: {
        fontSize: 28,
        fontWeight: '700',
        lineHeight: 36,
        textAlign: 'right',
    },
    h2: {
        fontSize: 22,
        fontWeight: '600',
        lineHeight: 28,
        textAlign: 'right',
    },
    h3: {
        fontSize: 18,
        fontWeight: '600',
        lineHeight: 24,
        textAlign: 'right',
    },

    // Body text
    body: {
        fontSize: 16,
        fontWeight: '400',
        lineHeight: 22,
        textAlign: 'right',
    },
    bodySmall: {
        fontSize: 14,
        fontWeight: '400',
        lineHeight: 20,
        textAlign: 'right',
    },

    // Labels and captions
    label: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 18,
        textAlign: 'right',
    },
    caption: {
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 16,
        textAlign: 'right',
    },

    // Button text
    button: {
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 20,
        textAlign: 'center',
    },
    buttonSmall: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 18,
        textAlign: 'center',
    },
} as const;

export type TypographyName = keyof typeof Typography;
export default Typography;
