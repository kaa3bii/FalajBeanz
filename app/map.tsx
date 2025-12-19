import { Colors, Radius, Spacing } from '@/theme';
import { MapPin } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function MapScreen() {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <MapPin size={64} color={Colors.primary} strokeWidth={1.5} />
                </View>
                <Text style={styles.title}>الخريطة</Text>
                <Text style={styles.subtitle}>
                    ستظهر هنا خريطة الموردين القريبين منك
                </Text>

                {/* Placeholder map area */}
                <View style={styles.mapPlaceholder}>
                    <View style={styles.mapGrid}>
                        {[...Array(12)].map((_, i) => (
                            <View key={i} style={styles.mapCell} />
                        ))}
                    </View>
                    <View style={styles.mapMarker}>
                        <MapPin size={32} color={Colors.white} fill={Colors.primary} strokeWidth={2} />
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.cream,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: Spacing.xxl,
        paddingTop: Spacing.xl,
    },
    iconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: Colors.lightMint,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Spacing.xxl,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: Colors.darkText,
        textAlign: 'center',
        marginBottom: Spacing.sm,
    },
    subtitle: {
        fontSize: 15,
        color: Colors.grayText,
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: Spacing.xxl,
    },
    mapPlaceholder: {
        width: '100%',
        height: 250,
        backgroundColor: Colors.lightMint,
        borderRadius: Radius.xl,
        overflow: 'hidden',
        position: 'relative',
    },
    mapGrid: {
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    mapCell: {
        width: '25%',
        height: '33.33%',
        borderWidth: 1,
        borderColor: Colors.softTeal,
    },
    mapMarker: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginLeft: -16,
        marginTop: -32,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
});
