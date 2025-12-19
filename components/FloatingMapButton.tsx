import { Colors, Radius, Spacing } from '@/theme';
import { MapPin } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface FloatingMapButtonProps {
    onPress?: () => void;
}

export default function FloatingMapButton({ onPress }: FloatingMapButtonProps) {
    return (
        <View style={styles.wrapper}>
            <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.9}>
                <View style={styles.iconContainer}>
                    <MapPin size={20} color={Colors.white} strokeWidth={2} />
                </View>
                <Text style={styles.text}>خريطة</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,
        alignItems: 'center',
        zIndex: 100,
    },
    button: {
        flexDirection: 'row-reverse', // RTL
        alignItems: 'center',
        backgroundColor: Colors.deepTeal,
        paddingHorizontal: Spacing.xl,
        paddingVertical: 12,
        borderRadius: Radius.full,
        gap: Spacing.sm,
        // Shadow
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    iconContainer: {
        width: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.white,
    },
});
