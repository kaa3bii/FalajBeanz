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
import { Bell, ChevronLeft, Droplet, Heart, MapPin, Users } from 'lucide-react-native';
import React, { useCallback, useRef, useState } from 'react';
import { Animated, Easing, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Floating Donate Button with animated menu
function FloatingDonateButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [showMosqueSubmenu, setShowMosqueSubmenu] = useState(false);
    const [showFamilySubmenu, setShowFamilySubmenu] = useState(false);
    const [showOtherSubmenu, setShowOtherSubmenu] = useState(false);
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;
    const overlayAnim = useRef(new Animated.Value(0)).current;
    const menuItem1 = useRef(new Animated.Value(0)).current;
    const menuItem2 = useRef(new Animated.Value(0)).current;
    const menuItem3 = useRef(new Animated.Value(0)).current;
    const subMenuItem1 = useRef(new Animated.Value(0)).current;
    const subMenuItem2 = useRef(new Animated.Value(0)).current;
    const familySubItem1 = useRef(new Animated.Value(0)).current;
    const familySubItem2 = useRef(new Animated.Value(0)).current;
    const familySubItem3 = useRef(new Animated.Value(0)).current;
    const otherSubItem1 = useRef(new Animated.Value(0)).current;
    const otherSubItem2 = useRef(new Animated.Value(0)).current;
    const backButtonAnim = useRef(new Animated.Value(0)).current;

    const hideMainMenu = useCallback(() => {
        Animated.parallel([
            Animated.timing(menuItem1, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(menuItem2, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(menuItem3, { toValue: 0, duration: 150, useNativeDriver: true }),
        ]).start();
    }, [menuItem1, menuItem2, menuItem3]);

    const showMainMenu = useCallback(() => {
        Animated.stagger(80, [
            Animated.spring(menuItem1, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
            Animated.spring(menuItem2, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
            Animated.spring(menuItem3, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
        ]).start();
    }, [menuItem1, menuItem2, menuItem3]);

    const closeAll = useCallback(() => {
        setShowMosqueSubmenu(false);
        setShowFamilySubmenu(false);
        setShowOtherSubmenu(false);
        Animated.parallel([
            Animated.timing(subMenuItem1, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(subMenuItem2, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(familySubItem1, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(familySubItem2, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(familySubItem3, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(otherSubItem1, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(otherSubItem2, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(backButtonAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(menuItem1, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(menuItem2, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(menuItem3, { toValue: 0, duration: 150, useNativeDriver: true }),
        ]).start();
    }, [menuItem1, menuItem2, menuItem3, subMenuItem1, subMenuItem2, familySubItem1, familySubItem2, familySubItem3, otherSubItem1, otherSubItem2, backButtonAnim]);

    const toggleMenu = useCallback(() => {
        const toValue = isOpen ? 0 : 1;

        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: isOpen ? 1 : 0.9,
                friction: 5,
                tension: 100,
                useNativeDriver: true,
            }),
            Animated.timing(rotateAnim, {
                toValue,
                duration: 300,
                easing: Easing.bezier(0.4, 0, 0.2, 1),
                useNativeDriver: true,
            }),
            Animated.timing(overlayAnim, {
                toValue,
                duration: 250,
                useNativeDriver: true,
            }),
        ]).start();

        if (!isOpen) {
            setShowMosqueSubmenu(false);
            setShowFamilySubmenu(false);
            setShowOtherSubmenu(false);
            showMainMenu();
        } else {
            closeAll();
        }

        setIsOpen(!isOpen);
    }, [isOpen, scaleAnim, rotateAnim, overlayAnim, showMainMenu, closeAll]);

    const openMosqueSubmenu = useCallback(() => {
        hideMainMenu();
        subMenuItem1.setValue(0);
        subMenuItem2.setValue(0);
        backButtonAnim.setValue(0);

        setTimeout(() => {
            setShowMosqueSubmenu(true);
            Animated.stagger(80, [
                Animated.spring(subMenuItem1, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
                Animated.spring(subMenuItem2, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
                Animated.spring(backButtonAnim, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
            ]).start();
        }, 150);
    }, [subMenuItem1, subMenuItem2, backButtonAnim, hideMainMenu]);

    const openFamilySubmenu = useCallback(() => {
        hideMainMenu();
        familySubItem1.setValue(0);
        familySubItem2.setValue(0);
        familySubItem3.setValue(0);
        backButtonAnim.setValue(0);

        setTimeout(() => {
            setShowFamilySubmenu(true);
            Animated.stagger(80, [
                Animated.spring(familySubItem1, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
                Animated.spring(familySubItem2, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
                Animated.spring(familySubItem3, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
                Animated.spring(backButtonAnim, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
            ]).start();
        }, 150);
    }, [familySubItem1, familySubItem2, familySubItem3, backButtonAnim, hideMainMenu]);

    const openOtherSubmenu = useCallback(() => {
        hideMainMenu();
        otherSubItem1.setValue(0);
        otherSubItem2.setValue(0);
        backButtonAnim.setValue(0);

        setTimeout(() => {
            setShowOtherSubmenu(true);
            Animated.stagger(80, [
                Animated.spring(otherSubItem1, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
                Animated.spring(otherSubItem2, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
                Animated.spring(backButtonAnim, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
            ]).start();
        }, 150);
    }, [otherSubItem1, otherSubItem2, backButtonAnim, hideMainMenu]);

    const goBackToMainMenu = useCallback(() => {
        Animated.parallel([
            Animated.timing(subMenuItem1, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(subMenuItem2, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(familySubItem1, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(familySubItem2, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(familySubItem3, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(otherSubItem1, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(otherSubItem2, { toValue: 0, duration: 150, useNativeDriver: true }),
            Animated.timing(backButtonAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
        ]).start(() => {
            setShowMosqueSubmenu(false);
            setShowFamilySubmenu(false);
            setShowOtherSubmenu(false);
            menuItem1.setValue(0);
            menuItem2.setValue(0);
            menuItem3.setValue(0);
            showMainMenu();
        });
    }, [subMenuItem1, subMenuItem2, familySubItem1, familySubItem2, familySubItem3, otherSubItem1, otherSubItem2, backButtonAnim, showMainMenu, menuItem1, menuItem2, menuItem3]);

    const handleMenuPress = useCallback((type: string) => {
        if (type === 'مسجد') {
            openMosqueSubmenu();
            return;
        }
        if (type === 'أسرة') {
            openFamilySubmenu();
            return;
        }
        if (type === 'وجهة أخرى') {
            openOtherSubmenu();
            return;
        }
        console.log(`Donate action: ${type}`);
        toggleMenu();
    }, [toggleMenu, openMosqueSubmenu, openFamilySubmenu, openOtherSubmenu]);

    const handleSubmenuPress = useCallback((type: string) => {
        console.log(`Submenu action: ${type}`);
        toggleMenu();
    }, [toggleMenu]);

    const rotation = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '45deg'],
    });

    const createMenuItemStyle = (anim: Animated.Value, index: number) => {
        const translateY = anim.interpolate({
            inputRange: [0, 1],
            outputRange: [0, -55 * (index + 1)],
        });
        const scale = anim.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0.3, 0.8, 1],
        });
        return {
            transform: [{ translateY }, { scale }],
            opacity: anim,
        };
    };

    const menuItems = [
        { icon: Droplet, label: 'مسجد', color: Colors.primary, anim: menuItem1 },
        { icon: Users, label: 'أسرة', color: Colors.primary, anim: menuItem2 },
        { icon: MapPin, label: 'وجهة أخرى', color: Colors.primary, anim: menuItem3 },
    ];

    const mosqueSubmenuItems = [
        { icon: Droplet, label: 'مسجد سابق', color: Colors.primary, anim: subMenuItem1 },
        { icon: MapPin, label: 'مسجد من الخريطة', color: Colors.primary, anim: subMenuItem2 },
    ];

    const familySubmenuItems = [
        { icon: MapPin, label: 'عنوان محفوظ/سابق', color: Colors.primary, anim: familySubItem1 },
        { icon: MapPin, label: 'من الخريطة', color: Colors.primary, anim: familySubItem2 },
        { icon: Users, label: 'من الفريق الخيري', color: Colors.primary, anim: familySubItem3 },
    ];

    const otherSubmenuItems = [
        { icon: MapPin, label: 'من الخريطة', color: Colors.primary, anim: otherSubItem1 },
        { icon: MapPin, label: 'عنوان محفوظ/سابق', color: Colors.primary, anim: otherSubItem2 },
    ];

    return (
        <>
            <Animated.View
                style={[
                    styles.donateOverlay,
                    { opacity: overlayAnim, pointerEvents: isOpen ? 'auto' : 'none' },
                ]}
            >
                <Pressable style={StyleSheet.absoluteFill} onPress={toggleMenu} />
            </Animated.View>

            <View style={styles.donateMenuContainer} pointerEvents="box-none">
                {/* Main Menu Items */}
                {!showMosqueSubmenu && !showFamilySubmenu && !showOtherSubmenu && menuItems.map((item, index) => (
                    <Animated.View
                        key={item.label}
                        style={[styles.donateMenuItem, createMenuItemStyle(item.anim, index)]}
                    >
                        <TouchableOpacity
                            style={[styles.donateMenuButton, { backgroundColor: item.color }]}
                            onPress={() => handleMenuPress(item.label)}
                            activeOpacity={0.8}
                        >
                            <item.icon size={18} color={Colors.white} strokeWidth={2} />
                            <Text style={styles.donateMenuButtonText}>{item.label}</Text>
                        </TouchableOpacity>
                    </Animated.View>
                ))}

                {/* Mosque Submenu Items */}
                {showMosqueSubmenu && (
                    <>
                        {mosqueSubmenuItems.map((item, index) => (
                            <Animated.View
                                key={item.label}
                                style={[styles.donateMenuItem, createMenuItemStyle(item.anim, index)]}
                            >
                                <TouchableOpacity
                                    style={[styles.donateMenuButton, { backgroundColor: item.color }]}
                                    onPress={() => handleSubmenuPress(item.label)}
                                    activeOpacity={0.8}
                                >
                                    <item.icon size={18} color={Colors.white} strokeWidth={2} />
                                    <Text style={styles.donateMenuButtonText}>{item.label}</Text>
                                </TouchableOpacity>
                            </Animated.View>
                        ))}
                        <Animated.View style={[styles.donateMenuItem, createMenuItemStyle(backButtonAnim, 2)]}>
                            <TouchableOpacity
                                style={[styles.donateMenuButton, { backgroundColor: Colors.grayText }]}
                                onPress={goBackToMainMenu}
                                activeOpacity={0.8}
                            >
                                <ChevronLeft size={18} color={Colors.white} strokeWidth={2} />
                                <Text style={styles.donateMenuButtonText}>رجوع</Text>
                            </TouchableOpacity>
                        </Animated.View>
                    </>
                )}

                {/* Family Submenu Items */}
                {showFamilySubmenu && (
                    <>
                        {familySubmenuItems.map((item, index) => (
                            <Animated.View
                                key={item.label}
                                style={[styles.donateMenuItem, createMenuItemStyle(item.anim, index)]}
                            >
                                <TouchableOpacity
                                    style={[styles.donateMenuButton, { backgroundColor: item.color }]}
                                    onPress={() => handleSubmenuPress(item.label)}
                                    activeOpacity={0.8}
                                >
                                    <item.icon size={18} color={Colors.white} strokeWidth={2} />
                                    <Text style={styles.donateMenuButtonText}>{item.label}</Text>
                                </TouchableOpacity>
                            </Animated.View>
                        ))}
                        <Animated.View style={[styles.donateMenuItem, createMenuItemStyle(backButtonAnim, 3)]}>
                            <TouchableOpacity
                                style={[styles.donateMenuButton, { backgroundColor: Colors.grayText }]}
                                onPress={goBackToMainMenu}
                                activeOpacity={0.8}
                            >
                                <ChevronLeft size={18} color={Colors.white} strokeWidth={2} />
                                <Text style={styles.donateMenuButtonText}>رجوع</Text>
                            </TouchableOpacity>
                        </Animated.View>
                    </>
                )}

                {/* Other Destination Submenu Items */}
                {showOtherSubmenu && (
                    <>
                        {otherSubmenuItems.map((item, index) => (
                            <Animated.View
                                key={item.label}
                                style={[styles.donateMenuItem, createMenuItemStyle(item.anim, index)]}
                            >
                                <TouchableOpacity
                                    style={[styles.donateMenuButton, { backgroundColor: item.color }]}
                                    onPress={() => handleSubmenuPress(item.label)}
                                    activeOpacity={0.8}
                                >
                                    <item.icon size={18} color={Colors.white} strokeWidth={2} />
                                    <Text style={styles.donateMenuButtonText}>{item.label}</Text>
                                </TouchableOpacity>
                            </Animated.View>
                        ))}
                        <Animated.View style={[styles.donateMenuItem, createMenuItemStyle(backButtonAnim, 2)]}>
                            <TouchableOpacity
                                style={[styles.donateMenuButton, { backgroundColor: Colors.grayText }]}
                                onPress={goBackToMainMenu}
                                activeOpacity={0.8}
                            >
                                <ChevronLeft size={18} color={Colors.white} strokeWidth={2} />
                                <Text style={styles.donateMenuButtonText}>رجوع</Text>
                            </TouchableOpacity>
                        </Animated.View>
                    </>
                )}
            </View>

            <Animated.View style={[styles.donateButtonContainer, { transform: [{ scale: scaleAnim }] }]}>
                <TouchableOpacity style={styles.floatingDonateButton} onPress={toggleMenu} activeOpacity={0.9}>
                    <View style={styles.iconContainer}>
                        <Animated.View style={{ transform: [{ rotate: rotation }] }}>
                            <Heart size={20} color={Colors.white} fill={isOpen ? Colors.white : 'transparent'} strokeWidth={2} />
                        </Animated.View>
                    </View>
                    <Text style={styles.floatingDonateButtonText}>تبرع الآن</Text>
                </TouchableOpacity>
            </Animated.View>
        </>
    );
}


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
            <FloatingDonateButton />
        </View>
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
        height: 120,
    },

    // Floating Donate Button Styles
    donateOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        zIndex: 100,
    },
    donateMenuContainer: {
        position: 'absolute',
        bottom: 100,
        left: 0,
        right: 0,
        zIndex: 101,
        alignItems: 'center',
    },
    donateMenuItem: {
        position: 'absolute',
        bottom: 0,
        alignItems: 'center',
    },
    donateMenuButton: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        paddingHorizontal: Spacing.xl,
        paddingVertical: Spacing.md,
        borderRadius: Radius.full,
        gap: Spacing.sm,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 6,
    },
    donateMenuButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.white,
    },
    donateButtonContainer: {
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,
        zIndex: 102,
        alignItems: 'center',
    },
    floatingDonateButton: {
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
    floatingDonateButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.white,
    },
});
