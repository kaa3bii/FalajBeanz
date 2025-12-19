// Border radius tokens
export const Radius = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    full: 9999,
} as const;

export type RadiusName = keyof typeof Radius;
export default Radius;
