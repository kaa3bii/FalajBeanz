import { Colors, Radius, Spacing } from '@/theme';
import { ChevronLeft } from 'lucide-react-native';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface RecentOrderCardProps {
    supplierName: string;
    itemsDescription: string;
    logoUrl: any; // Using require() results in any or number
    onPress?: () => void;
}

export default function RecentOrderCard({
    supplierName,
    itemsDescription,
    logoUrl,
    onPress
}: RecentOrderCardProps) {
    return (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={onPress}
        >
            <View style={styles.contentContainer}>
                {/* Logo */}
                <View style={styles.logoContainer}>
                    <Image source={logoUrl} style={styles.logo} resizeMode="contain" />
                </View>

                {/* Text Info */}
                <View style={styles.textContainer}>
                    <Text style={styles.supplierName} numberOfLines={1}>{supplierName}</Text>
                    <Text style={styles.itemsDescription} numberOfLines={1}>{itemsDescription}</Text>
                </View>

                {/* Chevron - Left for RTL */}
                <ChevronLeft size={20} color={Colors.grayText} />
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.white,
        borderRadius: Radius.lg,
        padding: Spacing.sm,
        // Dynamic width based on content
        alignSelf: 'flex-end', // Align to right (RTL start)
        marginRight: Spacing.lg, // Align with screen edge padding
        marginBottom: Spacing.xs,
        maxWidth: '85%', // Prevent full width on long text
        // Card Shadow
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
    },
    contentContainer: {
        flexDirection: 'row-reverse', // RTL layout
        alignItems: 'center',
    },
    logoContainer: {
        width: 40,
        height: 40,
        borderRadius: Radius.full,
        borderWidth: 1,
        borderColor: '#EEEEEE',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.white,
        marginLeft: Spacing.md,
    },
    logo: {
        width: 24,
        height: 24,
    },
    textContainer: {
        // flex: 1 removed to allow shrink-wrap
        justifyContent: 'center',
        alignItems: 'flex-end',
        paddingLeft: Spacing.md, // Add spacing between text and chevron (which is on the left)
    },
    supplierName: {
        fontSize: 15, // Reduced from 16
        fontWeight: '700',
        color: Colors.deepTeal,
        marginBottom: 2,
        textAlign: 'right',
    },
    itemsDescription: {
        fontSize: 13, // Reduced from 14
        color: Colors.grayText,
        textAlign: 'right',
    },
});
