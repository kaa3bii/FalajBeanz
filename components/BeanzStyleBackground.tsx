import React from 'react';
import { ImageBackground, StyleSheet, ViewStyle } from 'react-native';

const GlassLiquidBG = require('@/assets/images/Background3.png');

interface BeanzStyleBackgroundProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

export default function BeanzStyleBackground({ children, style }: BeanzStyleBackgroundProps) {
    return (
        <ImageBackground
            source={GlassLiquidBG}
            style={[styles.container, style]}
            resizeMode="cover"
        >
            {children}
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFBDE', // Fallback color
    },
});
