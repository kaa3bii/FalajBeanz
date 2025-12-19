import { mockFeaturedSupplier, mockSuppliers } from '@/data/mockHome';
import { Colors, Radius, Spacing } from '@/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Clock, Droplet, MapPin, Phone, Star } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SupplierDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const insets = useSafeAreaInsets();

    // Find the supplier
    const supplier = id === 'featured'
        ? mockFeaturedSupplier
        : mockSuppliers.find(s => s.id === id) ?? mockFeaturedSupplier;

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Hero Section */}
                <View style={[styles.hero, { backgroundColor: supplier.logoColor }]}>
                    <View style={styles.logoLarge}>
                        <Droplet size={48} color={Colors.white} fill={Colors.white} strokeWidth={0} />
                    </View>
                    <Text style={styles.heroName}>{supplier.name}</Text>
                    <Text style={styles.heroSubtitle}>{supplier.subtitle}</Text>
                </View>

                {/* Info Card */}
                <View style={styles.infoCard}>
                    <View style={styles.infoRow}>
                        <View style={styles.infoItem}>
                            <Star size={20} color={Colors.warning} fill={Colors.warning} />
                            <Text style={styles.infoValue}>{supplier.rating}</Text>
                            <Text style={styles.infoLabel}>({supplier.reviewCount} تقييم)</Text>
                        </View>
                        <View style={styles.infoDivider} />
                        <View style={styles.infoItem}>
                            <MapPin size={20} color={Colors.primary} />
                            <Text style={styles.infoValue}>{supplier.distance}</Text>
                            <Text style={styles.infoLabel}>من موقعك</Text>
                        </View>
                        <View style={styles.infoDivider} />
                        <View style={styles.infoItem}>
                            <Clock size={20} color={Colors.primary} />
                            <Text style={styles.infoValue}>٣٠ دقيقة</Text>
                            <Text style={styles.infoLabel}>تقريباً</Text>
                        </View>
                    </View>
                </View>

                {/* Location */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>الموقع</Text>
                    <View style={styles.locationCard}>
                        <MapPin size={24} color={Colors.primary} />
                        <Text style={styles.locationText}>{supplier.location}</Text>
                    </View>
                </View>

                {/* Products Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>المنتجات المتاحة</Text>

                    <View style={styles.productCard}>
                        <View style={styles.productInfo}>
                            <Text style={styles.productName}>مياه ٥ جالون</Text>
                            <Text style={styles.productDesc}>مياه نقية صحية</Text>
                        </View>
                        <Text style={styles.productPrice}>١٫٥٠٠ ر.ع</Text>
                    </View>

                    <View style={styles.productCard}>
                        <View style={styles.productInfo}>
                            <Text style={styles.productName}>مياه ١ جالون</Text>
                            <Text style={styles.productDesc}>مياه نقية صحية</Text>
                        </View>
                        <Text style={styles.productPrice}>٠٫٣٠٠ ر.ع</Text>
                    </View>

                    <View style={styles.productCard}>
                        <View style={styles.productInfo}>
                            <Text style={styles.productName}>عبوة صغيرة ٥٠٠ مل</Text>
                            <Text style={styles.productDesc}>كرتون (٢٤ عبوة)</Text>
                        </View>
                        <Text style={styles.productPrice}>٢٫٠٠٠ ر.ع</Text>
                    </View>
                </View>

                {/* Bottom padding */}
                <View style={styles.bottomPadding} />
            </ScrollView>

            {/* Order Button */}
            <View style={[styles.bottomBar, { paddingBottom: insets.bottom + Spacing.md }]}>
                <TouchableOpacity style={styles.callButton}>
                    <Phone size={20} color={Colors.primary} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.orderButton}>
                    <Text style={styles.orderButtonText}>اطلب الآن</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.cream,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    hero: {
        paddingVertical: Spacing.xxxl,
        paddingHorizontal: Spacing.lg,
        alignItems: 'center',
    },
    logoLarge: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255,255,255,0.25)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Spacing.lg,
    },
    heroName: {
        fontSize: 28,
        fontWeight: '700',
        color: Colors.white,
        textAlign: 'center',
        marginBottom: Spacing.xs,
    },
    heroSubtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.85)',
        textAlign: 'center',
    },
    infoCard: {
        marginHorizontal: Spacing.lg,
        marginTop: -Spacing.xxl,
        backgroundColor: Colors.white,
        borderRadius: Radius.xl,
        padding: Spacing.xl,
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 8,
    },
    infoRow: {
        flexDirection: 'row-reverse',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    infoItem: {
        alignItems: 'center',
        gap: 4,
    },
    infoValue: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.darkText,
        marginTop: 4,
    },
    infoLabel: {
        fontSize: 12,
        color: Colors.grayText,
    },
    infoDivider: {
        width: 1,
        height: 40,
        backgroundColor: Colors.lightGray,
    },
    section: {
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.xxl,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.darkText,
        textAlign: 'right',
        marginBottom: Spacing.md,
    },
    locationCard: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        backgroundColor: Colors.white,
        padding: Spacing.lg,
        borderRadius: Radius.lg,
        gap: Spacing.md,
    },
    locationText: {
        flex: 1,
        fontSize: 15,
        color: Colors.darkText,
        textAlign: 'right',
    },
    productCard: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colors.white,
        padding: Spacing.lg,
        borderRadius: Radius.lg,
        marginBottom: Spacing.md,
    },
    productInfo: {
        alignItems: 'flex-end',
    },
    productName: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.darkText,
        textAlign: 'right',
    },
    productDesc: {
        fontSize: 13,
        color: Colors.grayText,
        textAlign: 'right',
        marginTop: 2,
    },
    productPrice: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.primary,
    },
    bottomPadding: {
        height: 40,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row-reverse',
        alignItems: 'center',
        backgroundColor: Colors.white,
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.md,
        gap: Spacing.md,
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 8,
    },
    callButton: {
        width: 52,
        height: 52,
        borderRadius: Radius.lg,
        backgroundColor: Colors.lightMint,
        alignItems: 'center',
        justifyContent: 'center',
    },
    orderButton: {
        flex: 1,
        height: 52,
        borderRadius: Radius.lg,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    orderButtonText: {
        fontSize: 17,
        fontWeight: '600',
        color: Colors.white,
    },
});
