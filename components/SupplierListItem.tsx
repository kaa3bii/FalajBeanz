import { Supplier } from '@/data/mockHome';
import { Colors, Radius, Spacing } from '@/theme';
import { Droplet, Star } from 'lucide-react-native';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SupplierListItemProps {
    supplier: Supplier;
    onPress?: () => void;
}

export default function SupplierListItem({ supplier, onPress }: SupplierListItemProps) {
    const getStatusStyle = () => {
        switch (supplier.status) {
            case 'new':
                return { bg: Colors.mint, text: Colors.deepTeal, label: 'جديد' };
            case 'closed':
                return { bg: Colors.lightGray, text: Colors.grayText, label: 'مغلق' };
            default:
                return null;
        }
    };

    const statusStyle = getStatusStyle();

    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
            {/* Right side (RTL Start): Avatar */}
            <View style={[styles.avatar, { backgroundColor: supplier.logo ? Colors.white : supplier.logoColor }]}>
                {supplier.logo ? (
                    <Image source={supplier.logo} style={styles.logoImage} resizeMode="contain" />
                ) : (
                    <Droplet size={20} color={Colors.white} fill={Colors.white} strokeWidth={0} />
                )}
            </View>

            {/* Center: Content */}
            <View style={styles.content}>
                <Text style={styles.name} numberOfLines={1}>{supplier.name}</Text>

                <Text style={styles.distance} numberOfLines={1}>
                    {supplier.distance} · {supplier.location}
                </Text>

                <View style={styles.ratingRow}>
                    <Star size={14} color="#FFC107" fill="#FFC107" />
                    <Text style={styles.rating}>{supplier.rating}</Text>
                    <Text style={styles.reviewCount}>({supplier.reviewCount})</Text>
                </View>
            </View>

            {/* Left side (RTL End): Badge/Status */}
            <View style={styles.leftSection}>
                {statusStyle ? (
                    <View style={[styles.statusPill, { backgroundColor: statusStyle.bg }]}>
                        <Text style={[styles.statusText, { color: statusStyle.text }]}>
                            {statusStyle.label}
                        </Text>
                    </View>
                ) : (
                    <View /> /* Spacer or other info */
                )}
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row-reverse', // RTL: Logo on Right, Badge on Left
        alignItems: 'flex-start', // Top align or center? Reference items look top aligned or centered. Let's use center for now but logo might be taller.
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        backgroundColor: Colors.white,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0', // Light separator
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: Radius.full,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#EEEEEE',
    },
    logoImage: {
        width: 38,
        height: 38,
    },
    content: {
        flex: 1,
        marginRight: Spacing.md, // Spacing from Logo
        alignItems: 'flex-end', // Align text to Right
        justifyContent: 'center',
    },
    name: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.deepTeal,
        textAlign: 'right',
        marginBottom: 4,
    },
    distance: {
        fontSize: 13,
        color: '#666666', // Gray text
        textAlign: 'right',
        marginBottom: 4,
    },
    ratingRow: {
        flexDirection: 'row-reverse', // RTL
        alignItems: 'center',
        gap: 4,
    },
    rating: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.deepTeal,
    },
    reviewCount: {
        fontSize: 13,
        color: '#666666',
    },
    leftSection: {
        minWidth: 50,
        alignItems: 'flex-start', // Align badge to left
        justifyContent: 'flex-start',
        paddingTop: 2, // Slight offset to align with text top
    },
    statusPill: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: Radius.md,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },
});
