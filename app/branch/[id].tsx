import { mockBranches, mockFeaturedSupplier, mockProducts, mockSuppliers, Product, productCategories } from '@/data/mockHome';
import { Colors, Radius, Spacing } from '@/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, Clock, Droplet, Gift, Heart, Info, MapPin, Search, Star } from 'lucide-react-native';
import React, { useCallback, useRef, useState } from 'react';
import { Animated, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Category Tab Component
function CategoryTab({ category, isActive, onPress }: { category: typeof productCategories[0]; isActive: boolean; onPress: () => void }) {
    return (
        <TouchableOpacity
            style={[styles.categoryTab, isActive && styles.categoryTabActive]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <Text style={[styles.categoryTabText, isActive && styles.categoryTabTextActive]}>
                {category.name} {category.icon || ''}
            </Text>
        </TouchableOpacity>
    );
}

// Product Card Component
function ProductCard({ product, onPress }: { product: Product; onPress: () => void }) {
    const formatPrice = (price: number) => {
        return `${price.toFixed(3)} ر.ع`;
    };

    return (
        <TouchableOpacity style={styles.productCard} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.productContent}>
                {/* Product Info */}
                <View style={styles.productInfo}>
                    <Text style={styles.productName}>{product.name}</Text>
                    {product.description && (
                        <Text style={styles.productDescription}>{product.description}</Text>
                    )}
                    <Text style={styles.productPrice}>{formatPrice(product.price)}</Text>
                </View>

                {/* Stamp Icon */}
                {product.hasStamp && (
                    <View style={styles.stampIcon}>
                        <Droplet size={20} color={Colors.warning} strokeWidth={1.5} />
                    </View>
                )}

                {/* Product Image */}
                <View style={styles.productImageContainer}>
                    {product.image ? (
                        <Image source={product.image} style={styles.productImage} resizeMode="contain" />
                    ) : (
                        <View style={styles.productImagePlaceholder}>
                            <Droplet size={30} color={Colors.softTeal} />
                        </View>
                    )}
                </View>
            </View>
            <View style={styles.productDivider} />
        </TouchableOpacity>
    );
}

// Stamps Card Component
function StampsCard({ collected, total }: { collected: number; total: number }) {
    return (
        <View style={styles.stampsCard}>
            <View style={styles.stampsIconContainer}>
                <Droplet size={24} color={Colors.primary} strokeWidth={1.5} />
                <Droplet size={18} color={Colors.mint} strokeWidth={1.5} style={styles.stampsIconSmall} />
            </View>
            <View style={styles.stampsInfo}>
                <Text style={styles.stampsTitle}>{collected} من {total} نقاط</Text>
                <Text style={styles.stampsSubtitle}>للحصول على جالون مجاني</Text>
            </View>
            <Info size={20} color={Colors.grayText} />
        </View>
    );
}

// Gift Card Component
function GiftCard() {
    return (
        <View style={styles.giftCard}>
            <View style={styles.giftIconContainer}>
                <Gift size={24} color={Colors.primary} />
            </View>
            <View style={styles.giftInfo}>
                <Text style={styles.giftTitle}>هدية</Text>
                <Text style={styles.giftSubtitle}>أرسل هدية</Text>
            </View>
        </View>
    );
}

export default function BranchDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [activeCategory, setActiveCategory] = useState('trending');
    const [isFavorite, setIsFavorite] = useState(false);
    const scrollY = useRef(new Animated.Value(0)).current;

    // Find the branch
    const allBranches = Object.values(mockBranches).flat();
    const branch = allBranches.find(b => b.id === id);

    // Find the supplier for this branch
    const supplier = branch
        ? (branch.supplierId === 'featured'
            ? mockFeaturedSupplier
            : mockSuppliers.find(s => s.id === branch.supplierId) ?? mockFeaturedSupplier)
        : mockFeaturedSupplier;

    const handleCategoryPress = useCallback((categoryId: string) => {
        setActiveCategory(categoryId);
    }, []);

    const handleProductPress = useCallback((productId: string) => {
        console.log('Product pressed:', productId);
    }, []);

    const handleMapPress = useCallback(() => {
        router.push('/map');
    }, [router]);

    // Filter products by active category
    const filteredProducts = mockProducts.filter(p => p.categoryId === activeCategory);

    // Get status label
    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'new': return 'جديد';
            case 'closed': return 'مغلق';
            default: return null;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'new': return Colors.primary;
            case 'closed': return Colors.error;
            default: return Colors.grayText;
        }
    };

    if (!branch) {
        return (
            <View style={[styles.errorContainer, { paddingTop: insets.top }]}>
                <Text style={styles.errorText}>الفرع غير موجود</Text>
            </View>
        );
    }

    const statusLabel = getStatusLabel(branch.status);

    // Header opacity based on scroll
    const headerOpacity = scrollY.interpolate({
        inputRange: [0, 200],
        outputRange: [0, 1],
        extrapolate: 'clamp',
    });

    return (
        <View style={styles.container}>
            {/* Animated Header (appears on scroll) */}
            <Animated.View style={[styles.stickyHeader, { paddingTop: insets.top, opacity: headerOpacity }]}>
                <TouchableOpacity style={styles.headerBackButton} onPress={() => router.back()}>
                    <ChevronRight size={24} color={Colors.darkText} strokeWidth={2} />
                </TouchableOpacity>
                <View style={styles.headerCenter}>
                    {supplier.logo && (
                        <Image source={supplier.logo} style={styles.headerLogo} resizeMode="contain" />
                    )}
                    <Text style={styles.headerTitle} numberOfLines={1}>{branch.name}</Text>
                </View>
                <TouchableOpacity style={styles.headerSearchButton}>
                    <Search size={22} color={Colors.darkText} strokeWidth={2} />
                </TouchableOpacity>
            </Animated.View>

            <Animated.ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: true }
                )}
                scrollEventThrottle={16}
            >
                {/* Hero Section */}
                <View style={styles.heroSection}>
                    <LinearGradient
                        colors={[supplier.logoColor, Colors.mint]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.heroGradient}
                    >
                        {/* Header Buttons */}
                        <View style={[styles.heroHeader, { paddingTop: insets.top + Spacing.sm }]}>
                            <TouchableOpacity style={styles.heroButton} onPress={() => router.back()}>
                                <ChevronRight size={24} color={Colors.darkText} strokeWidth={2} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.heroButton}>
                                <Search size={22} color={Colors.darkText} strokeWidth={2} />
                            </TouchableOpacity>
                        </View>

                        {/* Decorative Droplets */}
                        <View style={styles.heroDecoration}>
                            <Droplet size={80} color="rgba(255,255,255,0.15)" fill="rgba(255,255,255,0.1)" />
                        </View>
                    </LinearGradient>

                    {/* Logo Overlay */}
                    <View style={styles.logoOverlay}>
                        <View style={styles.logoBadge}>
                            {supplier.logo ? (
                                <Image source={supplier.logo} style={styles.logoImage} resizeMode="contain" />
                            ) : (
                                <Droplet size={40} color={Colors.primary} />
                            )}
                        </View>
                        <TouchableOpacity
                            style={styles.favoriteButton}
                            onPress={() => setIsFavorite(!isFavorite)}
                        >
                            <Heart
                                size={22}
                                color={isFavorite ? Colors.error : Colors.grayText}
                                fill={isFavorite ? Colors.error : 'transparent'}
                                strokeWidth={2}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Branch Info Section */}
                <View style={styles.infoSection}>
                    {/* Name and Status */}
                    <View style={styles.nameRow}>
                        <Text style={styles.branchName}>{branch.name}</Text>
                        {statusLabel && (
                            <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(branch.status)}15` }]}>
                                <Text style={[styles.statusText, { color: getStatusColor(branch.status) }]}>
                                    {statusLabel}
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* Location Row */}
                    <View style={styles.infoRow}>
                        <View style={styles.infoItem}>
                            <MapPin size={16} color={Colors.grayText} strokeWidth={1.5} />
                            <Text style={styles.infoText}>{branch.distance}، {branch.location}</Text>
                        </View>
                        <TouchableOpacity style={styles.mapLink} onPress={handleMapPress}>
                            <Text style={styles.mapLinkText}>فتح الخريطة</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Ready Time */}
                    <View style={styles.infoRow}>
                        <View style={styles.infoItem}>
                            <Clock size={16} color={Colors.grayText} strokeWidth={1.5} />
                            <Text style={styles.infoText}>جاهز خلال ١٠ دقائق</Text>
                        </View>
                    </View>

                    {/* Open Hours */}
                    <View style={styles.infoRow}>
                        <View style={styles.infoItem}>
                            <Droplet size={16} color={Colors.grayText} strokeWidth={1.5} />
                            <Text style={styles.infoText}>مفتوح حتى ١١:٠٠ مساءً</Text>
                        </View>
                    </View>

                    {/* Rating Row */}
                    <View style={styles.ratingRow}>
                        <View style={styles.ratingItem}>
                            <Star size={16} color={Colors.warning} fill={Colors.warning} />
                            <Text style={styles.ratingText}>
                                {branch.rating > 0 ? branch.rating.toFixed(1) : '0.0'} ({branch.reviewCount})
                            </Text>
                        </View>
                        <TouchableOpacity style={styles.detailsLink}>
                            <Text style={styles.detailsLinkText}>التفاصيل</Text>
                            <ChevronLeft size={16} color={Colors.primary} />
                        </TouchableOpacity>
                    </View>

                    {/* Stamps and Gift Cards */}
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.cardsRow}
                    >
                        <StampsCard collected={0} total={6} />
                        <GiftCard />
                    </ScrollView>
                </View>

                {/* Category Tabs */}
                <View style={styles.categoriesSection}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoriesContainer}
                    >
                        {productCategories.map(category => (
                            <CategoryTab
                                key={category.id}
                                category={category}
                                isActive={activeCategory === category.id}
                                onPress={() => handleCategoryPress(category.id)}
                            />
                        ))}
                    </ScrollView>
                </View>

                {/* Products Section */}
                <View style={styles.productsSection}>
                    {/* Section Title */}
                    <Text style={styles.sectionTitle}>
                        {productCategories.find(c => c.id === activeCategory)?.name} {productCategories.find(c => c.id === activeCategory)?.icon || ''}
                    </Text>

                    {/* Product List */}
                    {filteredProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onPress={() => handleProductPress(product.id)}
                        />
                    ))}
                </View>

                {/* Bottom Padding */}
                <View style={styles.bottomPadding} />
            </Animated.ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    errorContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    errorText: {
        fontSize: 18,
        color: Colors.grayText,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 40,
    },

    // Sticky Header
    stickyHeader: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        flexDirection: 'row-reverse',
        alignItems: 'center',
        backgroundColor: Colors.white,
        paddingHorizontal: Spacing.md,
        paddingBottom: Spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: Colors.lightGray,
    },
    headerBackButton: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerCenter: {
        flex: 1,
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    headerLogo: {
        width: 28,
        height: 28,
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.darkText,
    },
    headerSearchButton: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },

    // Hero Section
    heroSection: {
        height: 220,
        position: 'relative',
    },
    heroGradient: {
        flex: 1,
        position: 'relative',
    },
    heroHeader: {
        flexDirection: 'row-reverse',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.md,
    },
    heroButton: {
        width: 40,
        height: 40,
        borderRadius: Radius.full,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    heroDecoration: {
        position: 'absolute',
        bottom: 20,
        left: '50%',
        transform: [{ translateX: -40 }],
        opacity: 0.5,
    },
    logoOverlay: {
        position: 'absolute',
        bottom: -35,
        left: Spacing.lg,
        right: Spacing.lg,
        flexDirection: 'row-reverse',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    logoBadge: {
        width: 80,
        height: 80,
        borderRadius: Radius.lg,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 6,
    },
    logoImage: {
        width: 56,
        height: 56,
    },
    favoriteButton: {
        width: 44,
        height: 44,
        borderRadius: Radius.full,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 35,
    },

    // Info Section
    infoSection: {
        paddingTop: 50,
        paddingHorizontal: Spacing.lg,
    },
    nameRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: Spacing.md,
    },
    branchName: {
        fontSize: 22,
        fontWeight: '700',
        color: Colors.darkText,
        flex: 1,
        textAlign: 'right',
    },
    statusBadge: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderRadius: Radius.md,
        marginLeft: Spacing.sm,
    },
    statusText: {
        fontSize: 13,
        fontWeight: '600',
    },
    infoRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: Spacing.sm,
    },
    infoItem: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: Spacing.xs,
    },
    infoText: {
        fontSize: 14,
        color: Colors.grayText,
    },
    mapLink: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderRadius: Radius.md,
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    mapLinkText: {
        fontSize: 13,
        fontWeight: '500',
        color: Colors.primary,
    },
    ratingRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Spacing.sm,
        marginBottom: Spacing.lg,
    },
    ratingItem: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: Spacing.xs,
    },
    ratingText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.darkText,
    },
    detailsLink: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
    },
    detailsLinkText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.primary,
    },

    // Cards Row
    cardsRow: {
        flexDirection: 'row-reverse',
        gap: Spacing.md,
        paddingBottom: Spacing.md,
    },
    stampsCard: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        backgroundColor: Colors.lightGray,
        borderRadius: Radius.lg,
        padding: Spacing.md,
        gap: Spacing.sm,
        minWidth: 200,
    },
    stampsIconContainer: {
        position: 'relative',
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    stampsIconSmall: {
        position: 'absolute',
        bottom: 0,
        right: -4,
    },
    stampsInfo: {
        flex: 1,
    },
    stampsTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.darkText,
        textAlign: 'right',
    },
    stampsSubtitle: {
        fontSize: 12,
        color: Colors.grayText,
        textAlign: 'right',
    },
    giftCard: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        backgroundColor: Colors.lightMint,
        borderRadius: Radius.lg,
        padding: Spacing.md,
        gap: Spacing.sm,
        minWidth: 120,
    },
    giftIconContainer: {
        width: 40,
        height: 40,
        borderRadius: Radius.full,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
    },
    giftInfo: {
        flex: 1,
    },
    giftTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.darkText,
        textAlign: 'right',
    },
    giftSubtitle: {
        fontSize: 12,
        color: Colors.grayText,
        textAlign: 'right',
    },

    // Categories Section
    categoriesSection: {
        borderBottomWidth: 1,
        borderBottomColor: Colors.lightGray,
        marginTop: Spacing.md,
    },
    categoriesContainer: {
        flexDirection: 'row-reverse',
        paddingHorizontal: Spacing.lg,
        gap: Spacing.sm,
    },
    categoryTab: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: Radius.full,
        marginBottom: Spacing.sm,
    },
    categoryTabActive: {
        backgroundColor: Colors.primary,
    },
    categoryTabText: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.grayText,
    },
    categoryTabTextActive: {
        color: Colors.white,
    },

    // Products Section
    productsSection: {
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.lg,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.darkText,
        textAlign: 'right',
        marginBottom: Spacing.md,
    },
    productCard: {
        marginBottom: 0,
    },
    productContent: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        paddingVertical: Spacing.lg,
    },
    productInfo: {
        flex: 1,
        alignItems: 'flex-end',
    },
    productName: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.darkText,
        textAlign: 'right',
    },
    productDescription: {
        fontSize: 13,
        color: Colors.grayText,
        textAlign: 'right',
        marginTop: 2,
    },
    productPrice: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.primary,
        marginTop: 4,
    },
    stampIcon: {
        marginLeft: Spacing.sm,
    },
    productImageContainer: {
        width: 100,
        height: 100,
        borderRadius: Radius.lg,
        backgroundColor: Colors.lightGray,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: Spacing.md,
        borderWidth: 1,
        borderColor: Colors.softTeal,
    },
    productImage: {
        width: 80,
        height: 80,
    },
    productImagePlaceholder: {
        width: 80,
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
    },
    productDivider: {
        height: 1,
        backgroundColor: Colors.lightGray,
    },
    bottomPadding: {
        height: 40,
    },
});
