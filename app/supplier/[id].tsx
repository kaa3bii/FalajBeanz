import { Branch, branchFilterChips, FilterChip, mockBranches, mockFeaturedSupplier, mockSuppliers } from '@/data/mockHome';
import { Colors, Radius, Spacing } from '@/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronRight, MapPin, Search, Star } from 'lucide-react-native';
import React, { useCallback, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Branch Card Component
function BranchCard({ branch, logo, onPress }: { branch: Branch; logo: any; onPress: () => void }) {
    const getStatusLabel = (status: Branch['status']) => {
        switch (status) {
            case 'new': return 'جديد';
            case 'closed': return 'مغلق';
            default: return null;
        }
    };

    const getStatusColor = (status: Branch['status']) => {
        switch (status) {
            case 'new': return Colors.primary;
            case 'closed': return Colors.error;
            default: return Colors.grayText;
        }
    };

    const statusLabel = getStatusLabel(branch.status);

    return (
        <TouchableOpacity style={styles.branchCard} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.branchContent}>
                {/* Logo */}
                <View style={styles.branchLogo}>
                    {logo ? (
                        <Image source={logo} style={styles.logoImage} resizeMode="contain" />
                    ) : (
                        <View style={styles.logoPlaceholder} />
                    )}
                </View>

                {/* Info */}
                <View style={styles.branchInfo}>
                    <View style={styles.branchNameRow}>
                        <Text style={styles.branchName}>{branch.name}</Text>
                        {statusLabel && (
                            <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(branch.status)}15` }]}>
                                <Text style={[styles.statusText, { color: getStatusColor(branch.status) }]}>
                                    {statusLabel}
                                </Text>
                            </View>
                        )}
                    </View>
                    <Text style={styles.branchLocation}>
                        {branch.distance} · {branch.location}
                    </Text>
                    <View style={styles.ratingRow}>
                        <Star size={14} color={Colors.warning} fill={Colors.warning} />
                        <Text style={styles.ratingText}>
                            {branch.rating > 0 ? branch.rating.toFixed(1) : '0.0'} ({branch.reviewCount})
                        </Text>
                    </View>
                </View>
            </View>
            <View style={styles.branchDivider} />
        </TouchableOpacity>
    );
}

// Filter Chip Component
function FilterChipItem({ chip, onPress }: { chip: FilterChip; onPress: () => void }) {
    return (
        <TouchableOpacity
            style={[styles.filterChip, chip.active && styles.filterChipActive]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <Text style={[styles.filterChipText, chip.active && styles.filterChipTextActive]}>
                {chip.label}
            </Text>
        </TouchableOpacity>
    );
}

export default function SupplierBranchesScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [searchQuery, setSearchQuery] = useState('');
    const [chips, setChips] = useState<FilterChip[]>(branchFilterChips);

    // Find the supplier
    const supplier = id === 'featured'
        ? mockFeaturedSupplier
        : mockSuppliers.find(s => s.id === id) ?? mockFeaturedSupplier;

    // Get branches for this supplier
    const branches = mockBranches[id ?? ''] ?? mockBranches['featured'] ?? [];

    const handleChipPress = useCallback((chipId: string) => {
        setChips(prevChips =>
            prevChips.map(chip => ({
                ...chip,
                active: chip.id === chipId ? !chip.active : chip.active,
            }))
        );
    }, []);

    const handleBranchPress = useCallback((branchId: string) => {
        router.push(`/branch/${branchId}`);
    }, [router]);

    const handleMapPress = useCallback(() => {
        router.push('/map');
    }, [router]);

    // Filter branches based on search and active chips
    const filteredBranches = branches.filter(branch => {
        if (searchQuery && !branch.name.includes(searchQuery) && !branch.location.includes(searchQuery)) {
            return false;
        }
        const openNowActive = chips.find(c => c.id === '1')?.active;
        if (openNowActive && branch.status === 'closed') {
            return false;
        }
        return true;
    });

    return (
            <View style={[styles.container, { paddingTop: insets.top }]}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                        <ChevronRight size={28} color={Colors.darkText} strokeWidth={2} />
                    </TouchableOpacity>
                </View>

                {/* Title */}
                <Text style={styles.title}>اختر الفرع للطلب</Text>

                {/* Supplier Info */}
                <View style={styles.supplierRow}>
                    <View style={styles.supplierLogo}>
                        {supplier.logo ? (
                            <Image source={supplier.logo} style={styles.supplierLogoImage} resizeMode="contain" />
                        ) : (
                            <View style={styles.supplierLogoPlaceholder} />
                        )}
                    </View>
                    <Text style={styles.supplierName}>فروع {supplier.name}</Text>
                </View>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <Search size={20} color={Colors.grayText} strokeWidth={1.5} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="بحث"
                        placeholderTextColor={Colors.grayText}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                {/* Filter Chips */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.chipsContainer}
                    style={styles.chipsScroll}
                >
                    {chips.map(chip => (
                        <FilterChipItem
                            key={chip.id}
                            chip={chip}
                            onPress={() => handleChipPress(chip.id)}
                        />
                    ))}
                </ScrollView>

                {/* Branch List */}
                <ScrollView
                    style={styles.branchList}
                    contentContainerStyle={styles.branchListContent}
                    showsVerticalScrollIndicator={false}
                >
                    {filteredBranches.map(branch => (
                        <BranchCard
                            key={branch.id}
                            branch={branch}
                            logo={supplier.logo}
                            onPress={() => handleBranchPress(branch.id)}
                        />
                    ))}
                    <View style={styles.bottomPadding} />
                </ScrollView>

                {/* Floating Map Button */}
                <View style={[styles.mapButtonContainer, { bottom: insets.bottom + 20 }]}>
                    <TouchableOpacity style={styles.mapButton} onPress={handleMapPress} activeOpacity={0.9}>
                        <MapPin size={18} color={Colors.white} strokeWidth={2} />
                        <Text style={styles.mapButtonText}>الخريطة</Text>
                    </TouchableOpacity>
                </View>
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
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
    },
    backButton: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: Colors.darkText,
        textAlign: 'right',
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.lg,
    },
    supplierRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.lg,
        gap: Spacing.md,
    },
    supplierLogo: {
        width: 56,
        height: 56,
        borderRadius: Radius.lg,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    supplierLogoImage: {
        width: 40,
        height: 40,
    },
    supplierLogoPlaceholder: {
        width: 40,
        height: 40,
        backgroundColor: Colors.lightGray,
        borderRadius: Radius.md,
    },
    supplierName: {
        fontSize: 18,
        fontWeight: '500',
        color: Colors.darkText,
    },
    searchContainer: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        backgroundColor: Colors.white,
        marginHorizontal: Spacing.lg,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        borderRadius: Radius.lg,
        gap: Spacing.sm,
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: Colors.darkText,
        textAlign: 'right',
    },
    chipsScroll: {
        marginTop: Spacing.lg,
        maxHeight: 50,
    },
    chipsContainer: {
        paddingHorizontal: Spacing.lg,
        gap: Spacing.sm,
        flexDirection: 'row-reverse',
    },
    filterChip: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: Radius.full,
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: Colors.softTeal,
    },
    filterChipActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    filterChipText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.darkText,
    },
    filterChipTextActive: {
        color: Colors.white,
    },
    branchList: {
        flex: 1,
        marginTop: Spacing.lg,
    },
    branchListContent: {
        paddingHorizontal: Spacing.lg,
    },
    branchCard: {
        backgroundColor: Colors.white,
        marginBottom: 0,
    },
    branchContent: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        paddingVertical: Spacing.lg,
        gap: Spacing.md,
    },
    branchLogo: {
        width: 60,
        height: 60,
        borderRadius: Radius.md,
        backgroundColor: Colors.lightGray,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: Colors.softTeal,
    },
    logoImage: {
        width: 44,
        height: 44,
    },
    logoPlaceholder: {
        width: 44,
        height: 44,
        backgroundColor: Colors.lightMint,
        borderRadius: Radius.sm,
    },
    branchInfo: {
        flex: 1,
        alignItems: 'flex-end',
    },
    branchNameRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: Spacing.sm,
        marginBottom: 4,
    },
    branchName: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.darkText,
    },
    statusBadge: {
        paddingHorizontal: Spacing.sm,
        paddingVertical: 2,
        borderRadius: Radius.sm,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '500',
    },
    branchLocation: {
        fontSize: 14,
        color: Colors.grayText,
        marginBottom: 4,
    },
    ratingRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 4,
    },
    ratingText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.darkText,
    },
    branchDivider: {
        height: 1,
        backgroundColor: Colors.lightGray,
    },
    bottomPadding: {
        height: 100,
    },
    mapButtonContainer: {
        position: 'absolute',
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    mapButton: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        backgroundColor: Colors.deepTeal,
        paddingHorizontal: Spacing.xl,
        paddingVertical: Spacing.md,
        borderRadius: Radius.full,
        gap: Spacing.sm,
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    mapButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.white,
    },
});
