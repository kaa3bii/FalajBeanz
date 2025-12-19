import BeanzStyleBackground from '@/components/BeanzStyleBackground';
import { Colors, Radius, Spacing } from '@/theme';
import { Bell, ChevronLeft, Droplet, HelpCircle, LogOut, Pencil, Settings, ShoppingBag, Trash2, User, Users } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Menu Item component
function MenuItem({
    icon,
    title,
    onPress,
    isDestructive = false
}: {
    icon: React.ReactNode;
    title: string;
    onPress?: () => void;
    isDestructive?: boolean;
}) {
    return (
        <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
            <ChevronLeft size={20} color={Colors.grayText} />
            <Text style={[styles.menuTitle, isDestructive && styles.menuTitleDestructive]}>
                {title}
            </Text>
            <View style={[styles.menuIcon, isDestructive && styles.menuIconDestructive]}>
                {icon}
            </View>
        </TouchableOpacity>
    );
}

// Address Card component
function AddressCard() {
    return (
        <View style={styles.addressCard}>
            <View style={styles.addressHeader}>
                <Text style={styles.addressLabel}>عناوينك</Text>
            </View>

            <View style={styles.addressRow}>
                <View style={styles.addressActions}>
                    <TouchableOpacity style={styles.addressAction}>
                        <Pencil size={18} color={Colors.grayText} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.addressAction}>
                        <Trash2 size={18} color={Colors.grayText} />
                    </TouchableOpacity>
                </View>
                <Text style={styles.addressName}>المنزل</Text>
            </View>

            {/* Address Plate */}
            <View style={styles.plateContainer}>
                <View style={styles.plateLogo}>
                    <Droplet size={20} color={Colors.primary} fill={Colors.mint} strokeWidth={1} />
                </View>
                <View style={styles.plateDisplay}>
                    <View style={styles.plateSection}>
                        <Text style={styles.plateText}>عُمان</Text>
                    </View>
                    <View style={styles.plateDivider} />
                    <View style={styles.plateSection}>
                        <Text style={styles.plateNumber}>مسقط</Text>
                    </View>
                    <View style={styles.plateDivider} />
                    <View style={styles.plateSection}>
                        <Text style={styles.plateNumber}>شارع السلطان قابوس</Text>
                    </View>
                </View>
            </View>

            {/* Pagination dots */}
            <View style={styles.paginationDots}>
                <View style={[styles.dot, styles.dotActive]} />
                <View style={styles.dot} />
            </View>
        </View>
    );
}

export default function ProfileScreen() {
    const insets = useSafeAreaInsets();

    return (
        <BeanzStyleBackground>
            <View style={[styles.container, { paddingTop: insets.top }]}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity style={styles.bellButton}>
                        <Bell size={24} color={Colors.deepTeal} strokeWidth={2} />
                    </TouchableOpacity>

                    <Text style={styles.title}>حسابي</Text>
                </View>

                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Profile Info */}
                    <TouchableOpacity style={styles.profileInfo} activeOpacity={0.7}>
                        <ChevronLeft size={24} color={Colors.grayText} />
                        <View style={styles.profileTextContainer}>
                            <Text style={styles.editText}>تعديل المعلومات الشخصية</Text>
                        </View>
                        <View style={styles.avatar}>
                            <User size={28} color={Colors.white} strokeWidth={2} />
                        </View>
                    </TouchableOpacity>

                    {/* Address Card */}
                    <AddressCard />

                    {/* Menu Items */}
                    <View style={styles.menuContainer}>
                        <MenuItem
                            icon={<Settings size={22} color={Colors.primary} strokeWidth={2} />}
                            title="الإعدادات"
                        />
                        <View style={styles.menuDivider} />
                        <MenuItem
                            icon={<ShoppingBag size={22} color={Colors.primary} strokeWidth={2} />}
                            title="الطلبات"
                        />
                        <View style={styles.menuDivider} />
                        <MenuItem
                            icon={<HelpCircle size={22} color={Colors.primary} strokeWidth={2} />}
                            title="المساعدة"
                        />
                        <View style={styles.menuDivider} />
                        <MenuItem
                            icon={<Users size={22} color={Colors.primary} strokeWidth={2} />}
                            title="تبديل الحساب"
                        />
                        <View style={styles.menuDivider} />
                        <MenuItem
                            icon={<LogOut size={22} color={Colors.error} strokeWidth={2} />}
                            title="تسجيل الخروج"
                            isDestructive
                        />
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

    // Profile Info
    profileInfo: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        paddingVertical: Spacing.lg,
        gap: Spacing.md,
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: Colors.deepTeal,
        alignItems: 'center',
        justifyContent: 'center',
    },
    profileTextContainer: {
        flex: 1,
    },
    editText: {
        fontSize: 16,
        color: Colors.darkText,
        textAlign: 'right',
    },

    // Address Card
    addressCard: {
        backgroundColor: Colors.white,
        borderRadius: Radius.xl,
        padding: Spacing.xl,
        marginBottom: Spacing.xl,
        // Shadow
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    addressHeader: {
        marginBottom: Spacing.md,
    },
    addressLabel: {
        fontSize: 14,
        color: Colors.grayText,
        textAlign: 'right',
    },
    addressRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: Spacing.lg,
    },
    addressName: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.darkText,
    },
    addressActions: {
        flexDirection: 'row',
        gap: Spacing.md,
    },
    addressAction: {
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
    },

    // Plate Display
    plateContainer: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: Spacing.md,
        marginBottom: Spacing.lg,
    },
    plateLogo: {
        width: 48,
        height: 48,
        borderRadius: Radius.md,
        backgroundColor: Colors.lightMint,
        alignItems: 'center',
        justifyContent: 'center',
    },
    plateDisplay: {
        flex: 1,
        flexDirection: 'row-reverse',
        backgroundColor: '#F5C842',
        borderRadius: Radius.md,
        overflow: 'hidden',
        height: 44,
    },
    plateSection: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: Spacing.sm,
    },
    plateDivider: {
        width: 1,
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.2)',
    },
    plateText: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.darkText,
    },
    plateNumber: {
        fontSize: 11,
        fontWeight: '700',
        color: Colors.darkText,
    },

    // Pagination dots
    paginationDots: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: Spacing.xs,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.softTeal,
    },
    dotActive: {
        backgroundColor: Colors.primary,
    },

    // Menu Container
    menuContainer: {
        backgroundColor: Colors.white,
        borderRadius: Radius.xl,
        overflow: 'hidden',
        // Shadow
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    menuItem: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.lg,
    },
    menuIcon: {
        width: 40,
        height: 40,
        borderRadius: Radius.md,
        backgroundColor: Colors.lightMint,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuIconDestructive: {
        backgroundColor: 'rgba(229, 57, 53, 0.1)',
    },
    menuTitle: {
        flex: 1,
        fontSize: 16,
        color: Colors.darkText,
        textAlign: 'right',
        marginRight: Spacing.md,
    },
    menuTitleDestructive: {
        color: Colors.error,
    },
    menuDivider: {
        height: 1,
        backgroundColor: Colors.lightGray,
        marginHorizontal: Spacing.lg,
    },

    bottomPadding: {
        height: 40,
    },
});
