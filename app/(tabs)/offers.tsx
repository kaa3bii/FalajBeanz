import BeanzStyleBackground from '@/components/BeanzStyleBackground';
import {
    getRelativeTime,
    getUrgencyColor,
    getUrgencyLabel,
    impactStats,
    mockMosques,
    mockUserDonations,
    Mosque,
} from '@/data/mockMosques';
import { Colors, Radius, Spacing } from '@/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, ChevronLeft, Droplet, HandHelping, MapPin } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Mosque Card Component
function MosqueCard({ mosque, onDonate }: { mosque: Mosque; onDonate: (mosque: Mosque) => void }) {
    const urgencyColor = getUrgencyColor(mosque.urgencyLevel);
    const urgencyLabel = getUrgencyLabel(mosque.urgencyLevel);
    const lastDonationText = getRelativeTime(mosque.lastDonation);

    return (
        <View style={styles.mosqueCard}>
            {/* Urgency Badge */}
            <View style={[styles.urgencyBadge, { backgroundColor: urgencyColor }]}>
                <Text style={styles.urgencyText}>{urgencyLabel}</Text>
            </View>

            <View style={styles.mosqueContent}>
                {/* Mosque Info */}
                <View style={styles.mosqueInfo}>
                    <Text style={styles.mosqueName}>{mosque.name}</Text>
                    <View style={styles.locationRow}>
                        <MapPin size={14} color={Colors.grayText} strokeWidth={1.5} />
                        <Text style={styles.locationText}>{mosque.location}</Text>
                    </View>
                    <View style={styles.lastDonationRow}>
                        <Droplet size={14} color={Colors.primary} strokeWidth={1.5} />
                        <Text style={styles.lastDonationText}>آخر تبرع: {lastDonationText}</Text>
                    </View>
                </View>

                {/* Donate Button */}
                <TouchableOpacity
                    style={styles.donateButton}
                    onPress={() => onDonate(mosque)}
                    activeOpacity={0.8}
                >
                    <Text style={styles.donateButtonText}>تبرع</Text>
                    <Text style={styles.gallonsText}>{mosque.gallonsNeeded} جالون</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

// Impact Stats Component
function ImpactStats() {
    return (
        <View style={styles.statsContainer}>
            <View style={styles.statItem}>
                <Text style={styles.statNumber}>{impactStats.totalGallonsDonated}</Text>
                <Text style={styles.statLabel}>جالون تم التبرع به</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
                <Text style={styles.statNumber}>{impactStats.mosquesHelped}</Text>
                <Text style={styles.statLabel}>مسجد تم مساعدته</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
                <Text style={styles.statNumber}>{impactStats.userTotalDonations}</Text>
                <Text style={styles.statLabel}>تبرعاتك</Text>
            </View>
        </View>
    );
}

// User Donation History Item
function DonationHistoryItem({ mosqueName, gallons, date }: { mosqueName: string; gallons: number; date: Date }) {
    return (
        <View style={styles.historyItem}>
            <View style={styles.historyInfo}>
                <Text style={styles.historyMosque}>{mosqueName}</Text>
                <Text style={styles.historyDate}>{getRelativeTime(date)}</Text>
            </View>
            <View style={styles.historyGallons}>
                <Droplet size={16} color={Colors.primary} fill={Colors.mint} strokeWidth={1} />
                <Text style={styles.historyGallonsText}>{gallons} جالون</Text>
            </View>
        </View>
    );
}

export default function DonateScreen() {
    const insets = useSafeAreaInsets();

    const handleDonate = (mosque: Mosque) => {
        // TODO: Implement donation flow
        console.log('Donate to:', mosque.name);
    };

    // Sort mosques by urgency (urgent first)
    const sortedMosques = [...mockMosques].sort((a, b) => {
        const order = { urgent: 0, moderate: 1, recent: 2 };
        return order[a.urgencyLevel] - order[b.urgencyLevel];
    });

    return (
        <BeanzStyleBackground>
            <View style={[styles.container, { paddingTop: insets.top }]}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity style={styles.bellButton}>
                        <Bell size={24} color={Colors.deepTeal} strokeWidth={2} />
                    </TouchableOpacity>

                    <View style={styles.headerCenter}>
                        <Text style={styles.title}>تبرع</Text>
                    </View>

                    <TouchableOpacity style={styles.historyButton}>
                        <Text style={styles.historyButtonText}>السجل</Text>
                        <ChevronLeft size={16} color={Colors.primary} />
                    </TouchableOpacity>
                </View>

                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Hero Banner */}
                    <LinearGradient
                        colors={[Colors.mint, Colors.lightMint]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.heroBanner}
                    >
                        <View style={styles.heroContent}>
                            <Text style={styles.heroTitle}>ساهم في سقيا المساجد</Text>
                            <Text style={styles.heroSubtitle}>تبرع بالمياه للمساجد المحتاجة</Text>
                        </View>

                        {/* Mosque Icon */}
                        <View style={styles.heroIllustration}>
                            <View style={styles.mosqueIcon}>
                                <Text style={styles.mosqueEmoji}>🕌</Text>
                            </View>
                        </View>
                    </LinearGradient>

                    {/* Impact Stats */}
                    <ImpactStats />

                    {/* Nearby Mosques Section */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>المساجد القريبة</Text>
                        <Text style={styles.sectionSubtitle}>مرتبة حسب الأولوية</Text>
                    </View>

                    {/* Mosque Cards */}
                    {sortedMosques.map((mosque) => (
                        <MosqueCard
                            key={mosque.id}
                            mosque={mosque}
                            onDonate={handleDonate}
                        />
                    ))}

                    {/* Donation History Section */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>تبرعاتك السابقة</Text>
                    </View>

                    <View style={styles.historyContainer}>
                        {mockUserDonations.map((donation) => (
                            <DonationHistoryItem
                                key={donation.id}
                                mosqueName={donation.mosqueName}
                                gallons={donation.gallons}
                                date={donation.date}
                            />
                        ))}
                    </View>

                    {/* Bottom padding */}
                    <View style={styles.bottomPadding} />
                </ScrollView>

                {/* Floating Donate Button */}
                <View style={styles.floatingButtonContainer}>
                    <TouchableOpacity style={styles.floatingButton} activeOpacity={0.9}>
                        <View style={styles.iconContainer}>
                            <Droplet size={9} color={Colors.white} fill={Colors.white} strokeWidth={1.5} />
                            <HandHelping size={14} color={Colors.white} strokeWidth={2} style={{ marginTop: -2 }} />
                        </View>
                        <Text style={styles.floatingButtonText}>تبرع الآن</Text>
                    </TouchableOpacity>
                </View>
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
    headerCenter: {
        flex: 1,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: Colors.darkText,
        textAlign: 'right',
    },
    historyButton: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 2,
    },
    historyButtonText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.primary,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: Spacing.lg,
    },

    // Hero Banner
    heroBanner: {
        borderRadius: Radius.xl,
        padding: Spacing.xl,
        flexDirection: 'row-reverse',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.lg,
        overflow: 'hidden',
    },
    heroContent: {
        flex: 1,
        alignItems: 'flex-end',
    },
    heroTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.deepTeal,
        textAlign: 'right',
        marginBottom: Spacing.xs,
    },
    heroSubtitle: {
        fontSize: 14,
        color: Colors.deepTeal,
        opacity: 0.8,
        textAlign: 'right',
    },
    heroIllustration: {
        width: 80,
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
    },
    mosqueIcon: {
        width: 70,
        height: 70,
        backgroundColor: 'rgba(255,255,255,0.5)',
        borderRadius: Radius.lg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    mosqueEmoji: {
        fontSize: 36,
    },

    // Stats
    statsContainer: {
        flexDirection: 'row-reverse',
        backgroundColor: Colors.white,
        borderRadius: Radius.xl,
        padding: Spacing.lg,
        marginBottom: Spacing.xl,
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 24,
        fontWeight: '700',
        color: Colors.primary,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 11,
        color: Colors.grayText,
        textAlign: 'center',
    },
    statDivider: {
        width: 1,
        backgroundColor: Colors.softTeal,
        marginHorizontal: Spacing.sm,
    },

    // Section
    section: {
        marginBottom: Spacing.md,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.darkText,
        textAlign: 'right',
    },
    sectionSubtitle: {
        fontSize: 13,
        color: Colors.grayText,
        textAlign: 'right',
    },

    // Mosque Card
    mosqueCard: {
        backgroundColor: Colors.white,
        borderRadius: Radius.xl,
        padding: Spacing.lg,
        marginBottom: Spacing.md,
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
        overflow: 'hidden',
    },
    urgencyBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderBottomLeftRadius: Radius.md,
    },
    urgencyText: {
        fontSize: 11,
        fontWeight: '600',
        color: Colors.white,
    },
    mosqueContent: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        marginTop: Spacing.md,
    },
    mosqueInfo: {
        flex: 1,
        alignItems: 'flex-end',
    },
    mosqueName: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.darkText,
        textAlign: 'right',
        marginBottom: Spacing.xs,
    },
    locationRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 4,
        marginBottom: 4,
    },
    locationText: {
        fontSize: 13,
        color: Colors.grayText,
    },
    lastDonationRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 4,
    },
    lastDonationText: {
        fontSize: 13,
        color: Colors.primary,
        fontWeight: '500',
    },
    donateButton: {
        backgroundColor: Colors.primary,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        borderRadius: Radius.lg,
        alignItems: 'center',
        marginLeft: Spacing.md,
    },
    donateButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.white,
    },
    gallonsText: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 2,
    },

    // History
    historyContainer: {
        backgroundColor: Colors.white,
        borderRadius: Radius.xl,
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    historyItem: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.lightMint,
    },
    historyInfo: {
        alignItems: 'flex-end',
    },
    historyMosque: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.darkText,
        textAlign: 'right',
    },
    historyDate: {
        fontSize: 12,
        color: Colors.grayText,
    },
    historyGallons: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 4,
    },
    historyGallonsText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.primary,
    },

    bottomPadding: {
        height: 100,
    },

    // Floating Button
    floatingButtonContainer: {
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,
        alignItems: 'center',
        zIndex: 100,
    },
    floatingButton: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        backgroundColor: Colors.deepTeal,
        paddingHorizontal: Spacing.xl,
        paddingVertical: 12,
        borderRadius: Radius.full,
        gap: Spacing.sm,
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
    floatingButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.white,
    },
});
