import { Supplier } from '@/data/mockHome';
import { Colors, Spacing } from '@/theme';
import { Star } from 'lucide-react-native';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SupplierListItemProps {
    supplier: Supplier;
    onPress?: () => void;
}

export default function SupplierListItem({ supplier, onPress }: SupplierListItemProps) {
    const isNew = supplier.status === 'new';

    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
            {/* Logo (Right side for RTL) */}
            <View style={styles.logoContainer}>
                {supplier.logo ? (
                    <Image source={supplier.logo} style={styles.logoImage} resizeMode="contain" />
                ) : (
                    <View style={[styles.logoPlaceholder, { backgroundColor: supplier.logoColor }]}>
                        <Text style={styles.logoInitial}>{supplier.name.charAt(0)}</Text>
                    </View>
                )}
            </View>

            {/* Content (Center) */}
            <View style={styles.content}>
                {/* Company Name */}
                <Text style={styles.name} numberOfLines={1}>{supplier.name}</Text>

                {/* Distance + Location */}
                <Text style={styles.locationText} numberOfLines={1}>
                    {supplier.distance} · {supplier.location}
                </Text>

                {/* Rating Row */}
                <View style={styles.ratingRow}>
                    <Star size={12} color="#FFC107" fill="#FFC107" />
                    <Text style={styles.rating}>{supplier.rating}</Text>
                    <Text style={styles.reviewCount}>({supplier.reviewCount})</Text>
                </View>
            </View>

            {/* Badge (Left side for RTL) */}
            <View style={styles.badgeContainer}>
                {isNew && (
                    <Text style={styles.newBadge}>New</Text>
                )}
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row-reverse', // RTL layout
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        backgroundColor: 'transparent',
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: 'rgba(9, 107, 104, 0.15)',
    },
    logoContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        overflow: 'hidden',
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#EEEEEE',
    },
    logoImage: {
        width: 56,
        height: 56,
        borderRadius: 28,
    },
    logoPlaceholder: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoInitial: {
        fontSize: 24,
        fontWeight: '700',
        color: Colors.white,
    },
    content: {
        flex: 1,
        marginRight: Spacing.md,
        alignItems: 'flex-end', // RTL text alignment
    },
    name: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.darkText,
        textAlign: 'right',
        marginBottom: 2,
    },
    locationText: {
        fontSize: 13,
        color: Colors.grayText,
        textAlign: 'right',
        marginBottom: 4,
    },
    ratingRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 4,
    },
    rating: {
        fontSize: 13,
        fontWeight: '500',
        color: Colors.darkText,
    },
    reviewCount: {
        fontSize: 13,
        color: Colors.grayText,
    },
    badgeContainer: {
        minWidth: 40,
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    newBadge: {
        fontSize: 13,
        fontWeight: '600',
        color: '#0096FF',
    },
});
