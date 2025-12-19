import BeanzStyleBackground from '@/components/BeanzStyleBackground';
import FilterChips from '@/components/FilterChips';
import FloatingMapButton from '@/components/FloatingMapButton';
import HeroCarousel from '@/components/HeroCarousel';
import HomeTopBar from '@/components/HomeTopBar';
import RecentOrderCard from '@/components/RecentOrderCard';
import SectionHeader from '@/components/SectionHeader';
import SupplierListItem from '@/components/SupplierListItem';

import {
  FilterChip,
  mockBanners,
  mockFilterChips,
  mockRecentOrder,
  mockSuppliers,
  Supplier,
} from '@/data/mockHome';
import { Colors, Radius, Spacing } from '@/theme';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [chips, setChips] = useState<FilterChip[]>(mockFilterChips);
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);

  const handleChipPress = useCallback((chipId: string) => {
    setChips(prevChips =>
      prevChips.map(chip => ({
        ...chip,
        active: chip.id === chipId ? !chip.active : chip.active,
      }))
    );

    // Mock filtering logic
    const activeChip = chips.find(c => c.id === chipId);
    if (activeChip?.label === 'مفتوح الآن') {
      setSuppliers(mockSuppliers.filter(s => s.status !== 'closed'));
    } else if (activeChip?.label === 'خصومات') {
      setSuppliers(mockSuppliers.filter(s => s.status === 'new'));
    } else {
      setSuppliers(mockSuppliers);
    }
  }, [chips]);

  const handleSupplierPress = useCallback((supplierId: string) => {
    router.push(`/supplier/${supplierId}`);
  }, [router]);

  const handleMapPress = useCallback(() => {
    router.push('/map');
  }, [router]);

  const handleRecentOrderPress = useCallback(() => {
    // Navigate to recent order details or re-order
    console.log('Recent order pressed');
  }, []);

  return (
    <BeanzStyleBackground>
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* Scrollable Content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          stickyHeaderIndices={[2]} // Index of FilterChips container
        >
          {/* Index 0: Top Content (Transparent Background) */}
          <View>
            {/* Top Bar - Now scrolls with content */}
            <HomeTopBar
              onSearchPress={() => console.log('Search pressed')}
              onNotificationPress={() => console.log('Notifications pressed')}
            />

            <HeroCarousel banners={mockBanners} />

            <View style={styles.recentOrderContainer}>
              <RecentOrderCard
                supplierName={mockRecentOrder.supplierName}
                itemsDescription={mockRecentOrder.itemsDescription}
                logoUrl={mockRecentOrder.logo}
                onPress={handleRecentOrderPress}
              />
            </View>
          </View>

          {/* Index 1: Sheet Header (White + Top Radius) */}
          <View style={styles.sheetHeader}>
            <View style={{ height: Spacing.md }} />
            <SectionHeader title="الأقرب إليك" />
          </View>

          {/* Index 2: Sticky Filters (White) */}
          <View style={styles.stickyFilterContainer}>
            <FilterChips
              chips={chips}
              onChipPress={handleChipPress}
            />
          </View>

          {/* Index 3: Supplier List (White) */}
          <View style={styles.sheetBody}>
            <View style={styles.supplierList}>
              {suppliers.map((supplier) => (
                <SupplierListItem
                  key={supplier.id}
                  supplier={supplier}
                  onPress={() => handleSupplierPress(supplier.id)}
                />
              ))}
            </View>

            <View style={styles.bottomPadding} />
          </View>
        </ScrollView>

        {/* Floating Map Button */}
        <FloatingMapButton onPress={handleMapPress} />
      </View>
    </BeanzStyleBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 0,
  },
  recentOrderContainer: {
    marginBottom: Spacing.xl,
  },
  sheetHeader: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  stickyFilterContainer: {
    backgroundColor: Colors.white,
    paddingBottom: Spacing.sm,
    // Ensure it sits on top if needed, though natural render order + sticky handles it.
    zIndex: 10,
  },
  sheetBody: {
    backgroundColor: Colors.white,
    minHeight: 500,
    paddingBottom: 100,
  },
  supplierList: {
    marginTop: Spacing.sm,
  },
  bottomPadding: {
    height: 80,
  },
});
