import BeanzStyleBackground from '@/components/BeanzStyleBackground';
import { Colors, Radius, Spacing } from '@/theme';
import { Bell, Check, ChevronLeft, Droplet, Plus } from 'lucide-react-native';
import React from 'react';
import { Image, ImageSourcePropType, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Import supplier logos
const AlainLogo = require('@/assets/images/alain.png');
const WahaLogo = require('@/assets/images/waha.png');

// Stamp component for collectible stamps
function StampCircle({ collected = false }: { collected?: boolean }) {
    return (
        <View style={[
            styles.stampCircle,
            collected ? styles.stampCollected : styles.stampEmpty
        ]}>
            {collected && (
                <View style={styles.stampInner}>
                    <Check size={16} color={Colors.white} strokeWidth={3} />
                </View>
            )}
        </View>
    );
}

// Stamps Card component
function StampsCard({
    supplierName,
    collected,
    total,
    logo
}: {
    supplierName: string;
    collected: number;
    total: number;
    logo?: ImageSourcePropType;
}) {
    const stamps = Array.from({ length: total }, (_, i) => i < collected);

    return (
        <View style={styles.stampsCard}>
            <View style={styles.stampsHeader}>
                <View style={styles.supplierInfo}>
                    <View style={styles.supplierLogo}>
                        {logo ? (
                            <Image source={logo} style={styles.logoImage} resizeMode="contain" />
                        ) : (
                            <Droplet size={20} color={Colors.primary} fill={Colors.mint} strokeWidth={1} />
                        )}
                    </View>
                    <View>
                        <Text style={styles.supplierName}>{supplierName}</Text>
                        <Text style={styles.stampsCount}>{collected} من {total}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.stampsGrid}>
                {stamps.map((isCollected, index) => (
                    <StampCircle key={index} collected={isCollected} />
                ))}
            </View>
        </View>
    );
}

export default function WalletScreen() {
    const insets = useSafeAreaInsets();

    return (
        <BeanzStyleBackground>
            <View style={[styles.container, { paddingTop: insets.top }]}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity style={styles.bellButton}>
                        <Bell size={24} color={Colors.deepTeal} strokeWidth={2} />
                    </TouchableOpacity>

                    <Text style={styles.title}>المحفظة</Text>
                </View>

                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Balance Card */}
                    <View style={styles.balanceCard}>
                        <View style={styles.balanceHeader}>
                            <Text style={styles.balanceTitle}>الرصيد</Text>
                            <TouchableOpacity style={styles.historyButton}>
                                <Text style={styles.historyText}>السجل</Text>
                                <ChevronLeft size={16} color={Colors.white} />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.balanceSubtitle}>أسرع طريقة للدفع</Text>

                        <View style={styles.balanceBottom}>
                            <View style={styles.balanceAmount}>
                                <Text style={styles.amountNumber}>0.000</Text>
                                <Text style={styles.amountCurrency}>ر.ع</Text>
                            </View>

                            <TouchableOpacity style={styles.topUpButton}>
                                <Plus size={18} color={Colors.deepTeal} strokeWidth={2.5} />
                                <Text style={styles.topUpText}>شحن</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Stamps Section */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>الطوابع</Text>
                        <Text style={styles.sectionSubtitle}>اجمع الطوابع واحصل على جالون مجاني</Text>
                    </View>

                    {/* Stamps Cards with real logos */}
                    <StampsCard supplierName="العين" collected={1} total={6} logo={AlainLogo} />
                    <StampsCard supplierName="الواحة" collected={3} total={6} logo={WahaLogo} />

                    {/* Bottom padding */}
                    <View style={styles.bottomPadding} />
                </ScrollView>
            </View>
        </BeanzStyleBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
    },
    bellButton: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: Colors.darkText,
        textAlign: 'right',
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: Spacing.lg,
    },

    // Balance Card
    balanceCard: {
        backgroundColor: Colors.deepTeal,
        borderRadius: Radius.xl,
        padding: Spacing.xl,
        marginBottom: Spacing.xxl,
        // Shadow
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    balanceHeader: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: Spacing.xs,
    },
    balanceTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.white,
    },
    historyButton: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 2,
    },
    historyText: {
        fontSize: 14,
        color: Colors.white,
        opacity: 0.9,
    },
    balanceSubtitle: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.7)',
        textAlign: 'right',
        marginBottom: Spacing.xl,
    },
    balanceBottom: {
        flexDirection: 'row-reverse',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    balanceAmount: {
        flexDirection: 'row-reverse',
        alignItems: 'flex-end',
        gap: Spacing.sm,
    },
    amountNumber: {
        fontSize: 42,
        fontWeight: '700',
        color: Colors.white,
        lineHeight: 46,
    },
    amountCurrency: {
        fontSize: 18,
        fontWeight: '500',
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 8,
    },
    topUpButton: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        backgroundColor: Colors.white,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        borderRadius: Radius.full,
        gap: Spacing.xs,
    },
    topUpText: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.deepTeal,
    },

    // Section
    section: {
        marginBottom: Spacing.lg,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.darkText,
        textAlign: 'right',
        marginBottom: Spacing.xs,
    },
    sectionSubtitle: {
        fontSize: 14,
        color: Colors.grayText,
        textAlign: 'right',
    },

    // Stamps Card
    stampsCard: {
        backgroundColor: Colors.white,
        borderRadius: Radius.xl,
        padding: Spacing.xl,
        marginBottom: Spacing.lg,
        // Shadow
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    stampsHeader: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    supplierInfo: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: Spacing.md,
    },
    supplierLogo: {
        width: 44,
        height: 44,
        borderRadius: Radius.md,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    logoImage: {
        width: 36,
        height: 36,
    },
    supplierName: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.darkText,
        textAlign: 'right',
    },
    stampsCount: {
        fontSize: 13,
        color: Colors.grayText,
        textAlign: 'right',
    },
    stampsGrid: {
        flexDirection: 'row-reverse',
        flexWrap: 'wrap',
        gap: Spacing.md,
    },
    stampCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    stampEmpty: {
        borderWidth: 2,
        borderColor: Colors.softTeal,
        borderStyle: 'dashed',
    },
    stampCollected: {
        backgroundColor: '#F5C842',
    },
    stampInner: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#E5B832',
        alignItems: 'center',
        justifyContent: 'center',
    },

    bottomPadding: {
        height: 40,
    },
});
