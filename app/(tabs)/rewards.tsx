import BeanzStyleBackground from '@/components/BeanzStyleBackground';
import { Colors, Radius, Spacing } from '@/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, ChevronLeft, Droplet, Flame, Share2 } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Streak days component
function StreakDays({ completedDays = 1 }: { completedDays?: number }) {
    const days = [1, 2, 3, 4, 5];

    return (
        <View style={styles.streakDaysContainer}>
            {days.map((day, index) => (
                <React.Fragment key={day}>
                    <View style={[
                        styles.streakDay,
                        index < completedDays ? styles.streakDayActive : styles.streakDayInactive
                    ]}>
                        <Flame
                            size={28}
                            color={index < completedDays ? '#FF6B35' : Colors.softTeal}
                            fill={index < completedDays ? '#FF6B35' : 'transparent'}
                            strokeWidth={index < completedDays ? 0 : 1.5}
                        />
                    </View>
                    {index < days.length - 1 && (
                        <View style={styles.streakDash} />
                    )}
                </React.Fragment>
            ))}
        </View>
    );
}

export default function RewardsScreen() {
    const insets = useSafeAreaInsets();
    const currentPoints = 10;
    const nextLevelPoints = 100;
    const progressPercent = (currentPoints / nextLevelPoints) * 100;

    return (
        <BeanzStyleBackground>
            <View style={[styles.container, { paddingTop: insets.top }]}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity style={styles.bellButton}>
                        <Bell size={24} color={Colors.deepTeal} strokeWidth={2} />
                    </TouchableOpacity>

                    <View style={styles.headerCenter}>
                        <Text style={styles.title}>المكافآت</Text>
                    </View>

                    <TouchableOpacity style={styles.shareButton}>
                        <Share2 size={18} color={Colors.primary} strokeWidth={2} />
                        <Text style={styles.shareText}>مشاركة</Text>
                    </TouchableOpacity>
                </View>

                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Level Card */}
                    <LinearGradient
                        colors={['#F5E6C8', '#EED9A8', '#E8CC88']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.levelCard}
                    >
                        {/* Decorative circles */}
                        <View style={styles.levelDecorCircle1} />
                        <View style={styles.levelDecorCircle2} />

                        <View style={styles.levelHeader}>
                            <Text style={styles.levelTitle}>المستوى البرونزي</Text>
                            <TouchableOpacity style={styles.detailsButton}>
                                <Text style={styles.detailsText}>التفاصيل</Text>
                                <ChevronLeft size={16} color={Colors.darkText} />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.pointsDisplay}>
                            <View style={styles.pointsLeft}>
                                <Text style={styles.pointsNumber}>{currentPoints}</Text>
                                <Text style={styles.pointsLabel}>نقطة</Text>
                            </View>
                            <Text style={styles.pointsTarget}>{nextLevelPoints}</Text>
                        </View>

                        {/* Progress Bar */}
                        <View style={styles.progressContainer}>
                            <View style={styles.progressTrack}>
                                <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
                            </View>
                        </View>

                        <View style={styles.levelFooter}>
                            <Text style={styles.levelFooterText}>الحالي</Text>
                            <Text style={styles.levelFooterText}>للوصول للفضي</Text>
                        </View>
                    </LinearGradient>

                    {/* Drops (Points) Card */}
                    <View style={styles.sectionCard}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>القطرات</Text>
                            <TouchableOpacity style={styles.moreButton}>
                                <Text style={styles.moreText}>المزيد</Text>
                                <ChevronLeft size={16} color={Colors.primary} />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.sectionSubtitle}>اجمع واستبدل نقاط المكافآت</Text>

                        <View style={styles.pointsDisplayLarge}>
                            <Droplet size={28} color={Colors.primary} fill={Colors.mint} strokeWidth={1.5} />
                            <Text style={styles.pointsLarge}>{currentPoints}</Text>
                        </View>
                    </View>

                    {/* Streaks Card */}
                    <View style={styles.sectionCard}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>السلسلة</Text>
                            <TouchableOpacity style={styles.moreButton}>
                                <Text style={styles.moreText}>المزيد</Text>
                                <ChevronLeft size={16} color={Colors.primary} />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.sectionSubtitle}>
                            حقق سلسلة ٥ أيام للحصول على ٥٠٪ نقاط إضافية
                        </Text>
                        <Text style={styles.streakHint}>اطلب مياه للبدء</Text>

                        <StreakDays completedDays={1} />
                    </View>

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
    headerCenter: {
        flex: 1,
        alignItems: 'flex-end',
        paddingRight: Spacing.sm,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: Colors.darkText,
        textAlign: 'right',
    },
    shareButton: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        backgroundColor: Colors.white,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: Radius.full,
        borderWidth: 1,
        borderColor: Colors.primary,
        gap: 6,
    },
    shareText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.primary,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.md,
    },

    // Level Card
    levelCard: {
        borderRadius: Radius.xl,
        padding: Spacing.xl,
        marginBottom: Spacing.lg,
        overflow: 'hidden',
        // Shadow
        shadowColor: '#C4A65A',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 8,
    },
    levelDecorCircle1: {
        position: 'absolute',
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: 'rgba(255,255,255,0.15)',
        top: -50,
        right: -30,
    },
    levelDecorCircle2: {
        position: 'absolute',
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255,255,255,0.1)',
        bottom: -30,
        left: 50,
    },
    levelHeader: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: Spacing.lg,
    },
    levelTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.darkText,
        textAlign: 'right',
    },
    detailsButton: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 2,
    },
    detailsText: {
        fontSize: 14,
        color: Colors.darkText,
        opacity: 0.8,
    },
    pointsDisplay: {
        flexDirection: 'row-reverse',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        marginBottom: Spacing.md,
    },
    pointsLeft: {
        flexDirection: 'row-reverse',
        alignItems: 'flex-end',
        gap: 4,
    },
    pointsNumber: {
        fontSize: 48,
        fontWeight: '700',
        color: Colors.darkText,
        lineHeight: 52,
    },
    pointsLabel: {
        fontSize: 16,
        color: Colors.darkText,
        opacity: 0.7,
        marginBottom: 8,
    },
    pointsTarget: {
        fontSize: 20,
        fontWeight: '600',
        color: Colors.darkText,
        opacity: 0.6,
    },
    progressContainer: {
        marginBottom: Spacing.sm,
    },
    progressTrack: {
        height: 8,
        backgroundColor: 'rgba(255,255,255,0.5)',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#C4944A',
        borderRadius: 4,
    },
    levelFooter: {
        flexDirection: 'row-reverse',
        justifyContent: 'space-between',
    },
    levelFooterText: {
        fontSize: 13,
        color: Colors.darkText,
        opacity: 0.7,
    },

    // Section Cards
    sectionCard: {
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
    sectionHeader: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: Spacing.xs,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.darkText,
        textAlign: 'right',
    },
    moreButton: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 2,
    },
    moreText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.primary,
    },
    sectionSubtitle: {
        fontSize: 14,
        color: Colors.grayText,
        textAlign: 'right',
        marginBottom: Spacing.lg,
    },

    // Points Display Large
    pointsDisplayLarge: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: Spacing.sm,
        paddingTop: Spacing.md,
    },
    pointsLarge: {
        fontSize: 42,
        fontWeight: '300',
        color: Colors.darkText,
    },

    // Streaks
    streakHint: {
        fontSize: 13,
        color: Colors.grayText,
        textAlign: 'right',
        marginBottom: Spacing.xl,
    },
    streakDaysContainer: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing.md,
    },
    streakDay: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    streakDayActive: {
        backgroundColor: 'rgba(255, 107, 53, 0.1)',
    },
    streakDayInactive: {
        backgroundColor: Colors.lightGray,
    },
    streakDash: {
        width: 12,
        height: 2,
        backgroundColor: Colors.softTeal,
        marginHorizontal: 4,
    },

    bottomPadding: {
        height: 40,
    },
});
