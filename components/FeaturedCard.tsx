import { Supplier } from '@/data/mockHome';
import { Colors, Radius, Spacing } from '@/theme';
import { ChevronLeft, Droplet } from 'lucide-react-native';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface FeaturedCardProps {
    supplier: Supplier;
    onPress?: () => void;
}

export default function FeaturedCard({ supplier, onPress }: FeaturedCardProps) {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
            {/* Logo - use logo image if available */}
            <View style={[styles.logoContainer, { backgroundColor: supplier.logo ? Colors.white : supplier.logoColor }]}>
                {supplier.logo ? (
                    <Image source={supplier.logo} style={styles.logoImage} resizeMode="contain" />
                ) : (
                    <Droplet size={24} color={Colors.white} fill={Colors.white} strokeWidth={0} />
                )}
            </View>

            {/* Content - RTL aligned */}
            <View style={styles.content}>
                <Text style={styles.name}>{supplier.name}</Text>
                <Text style={styles.subtitle}>{supplier.subtitle}</Text>
            </View>

            {/* Chevron - Left arrow for RTL */}
            <View style={styles.chevronContainer}>
                <ChevronLeft size={24} color={Colors.grayText} strokeWidth={2} />
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row-reverse', // RTL
        alignItems: 'center',
        backgroundColor: Colors.white,
        marginHorizontal: Spacing.lg,
        marginTop: Spacing.lg,
        padding: Spacing.lg,
        borderRadius: Radius.xl,
        // Shadow
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    logoContainer: {
        width: 48,
        height: 48,
        borderRadius: Radius.md,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    logoImage: {
        width: 40,
        height: 40,
    },
    content: {
        flex: 1,
        marginRight: Spacing.md, // RTL margin
        alignItems: 'flex-end', // RTL
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.darkText,
        textAlign: 'right',
    },
    subtitle: {
        fontSize: 13,
        color: Colors.grayText,
        textAlign: 'right',
        marginTop: 2,
    },
    chevronContainer: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
