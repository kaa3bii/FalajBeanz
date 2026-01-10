import { Banner } from '@/data/mockHome';
import { Colors, Radius, Spacing } from '@/theme';
import { Droplet } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import { Dimensions, Image, NativeScrollEvent, NativeSyntheticEvent, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 32; // Full width with small side padding

interface HeroCarouselProps {
    banners: Banner[];
}

export default function HeroCarousel({ banners }: HeroCarouselProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollRef = useRef<ScrollView>(null);

    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const contentOffset = event.nativeEvent.contentOffset.x;
        const index = Math.round(contentOffset / CARD_WIDTH);
        setActiveIndex(index);
    };

    return (
        <View style={styles.container}>
            <ScrollView
                ref={scrollRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                contentContainerStyle={styles.scrollContent}
                snapToInterval={CARD_WIDTH + Spacing.sm} // Adjust snap for gap
                decelerationRate="fast"
            >
                {banners.map((banner, index) => (
                    <View
                        key={banner.id}
                        style={[
                            styles.bannerCard,
                            { backgroundColor: banner.backgroundColor },
                        ]}
                    >
                        {/* Decorative circles */}
                        <View style={[styles.decorCircle, styles.decorCircle1, { backgroundColor: banner.secondaryColor }]} />
                        <View style={[styles.decorCircle, styles.decorCircle2, { backgroundColor: 'rgba(255,255,255,0.2)' }]} />

                        {/* Content */}
                        <View style={styles.bannerContent}>
                            <Text style={styles.bannerTitle}>{banner.title}</Text>
                            <Text style={styles.bannerSubtitle}>{banner.subtitle}</Text>
                        </View>

                        {/* Image or Water droplet illustration */}
                        <View style={styles.illustrationContainer}>
                            {banner.image ? (
                                <Image
                                    source={banner.image}
                                    style={styles.bannerImage}
                                    resizeMode="cover"
                                />
                            ) : (
                                <View style={styles.phoneFrame}>
                                    <Droplet size={40} color={Colors.white} fill={Colors.primary} strokeWidth={1.5} />
                                </View>
                            )}
                        </View>
                    </View>
                ))}
            </ScrollView>

            {/* Pagination dots */}
            <View style={styles.pagination}>
                {banners.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            index === activeIndex ? styles.dotActive : styles.dotInactive,
                        ]}
                    />
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: Spacing.md,
    },
    scrollContent: {
        gap: Spacing.sm,
        paddingHorizontal: 16,
    },
    bannerCard: {
        width: CARD_WIDTH,
        height: 160,
        borderRadius: Radius.xl,
        padding: Spacing.xl,
        overflow: 'hidden',
        flexDirection: 'row-reverse', // RTL
        justifyContent: 'space-between',
        alignItems: 'center',
        // Shadow
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 8,
    },
    decorCircle: {
        position: 'absolute',
        borderRadius: 9999,
    },
    decorCircle1: {
        width: 120,
        height: 120,
        top: -40,
        right: -20,
        opacity: 0.3,
    },
    decorCircle2: {
        width: 80,
        height: 80,
        bottom: -30,
        left: 30,
    },
    bannerContent: {
        flex: 1,
        alignItems: 'flex-end', // RTL
    },
    bannerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.deepTeal,
        textAlign: 'right',
        marginBottom: Spacing.xs,
    },
    bannerSubtitle: {
        fontSize: 14,
        fontWeight: '400',
        color: 'rgba(9, 107, 104, 0.85)',
        textAlign: 'right',
    },
    illustrationContainer: {
        width: 100,
        height: 120,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderRadius: Radius.lg,
    },
    bannerImage: {
        width: 100,
        height: 120,
        borderRadius: Radius.lg,
    },
    phoneFrame: {
        width: 70,
        height: 100,
        backgroundColor: 'rgba(255,255,255,0.25)',
        borderRadius: Radius.lg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: Spacing.md,
        gap: Spacing.xs,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    dotActive: {
        backgroundColor: Colors.primary,
        width: 20,
    },
    dotInactive: {
        backgroundColor: Colors.softTeal,
    },
});
