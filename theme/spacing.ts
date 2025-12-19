// Spacing scale based on 4px grid
export const Spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    huge: 48,
} as const;

export type SpacingName = keyof typeof Spacing;
export default Spacing;
