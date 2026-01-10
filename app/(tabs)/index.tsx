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
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Cross-platform glass effect component
function GlassView({ style, children }: { style?: ViewStyle | ViewStyle[]; children: React.ReactNode }) {
  if (Platform.OS === 'web') {
    const webStyle = {
      backgroundColor: 'rgba(232, 245, 243, 0.75)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
    } as ViewStyle;

    return (
      <View style={[style, webStyle]}>
        {children}
      </View>
    );
  }
  return (
    <BlurView intensity={80} tint="light" style={style}>
      {children}
    </BlurView>
  );
}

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
    <View style={styles.container}>
      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top }]}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[2]}
        bounces={true}
        alwaysBounceVertical={true}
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

        {/* Index 1: Sheet Header */}
        <View style={styles.sheetContainer}>
          <GlassView style={styles.sheetHeader}>
            <View style={styles.sheetHandle} />
            <SectionHeader title="الأقرب إليك" />
          </GlassView>
        </View>

        {/* Index 2: Sticky Filters */}
        <GlassView style={styles.stickyFilterContainer}>
          <FilterChips
            chips={chips}
            onChipPress={handleChipPress}
          />
        </GlassView>

        {/* Index 3: Supplier List */}
        <GlassView style={styles.sheetBody}>
          <View style={styles.supplierList}>
            {suppliers.map((supplier) => (
              <SupplierListItem
                key={supplier.id}
                supplier={supplier}
                onPress={() => handleSupplierPress(supplier.id)}
              />
            ))}
          </View>

          {/* View All Button */}
          <TouchableOpacity style={styles.viewAllButton} onPress={() => console.log('View all pressed')}>
            <Text style={styles.viewAllText}>عرض الكل</Text>
          </TouchableOpacity>

          <View style={styles.bottomPadding} />
        </GlassView>
      </ScrollView>

      {/* Floating Map Button */}
      <FloatingMapButton onPress={handleMapPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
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
  sheetContainer: {
    marginTop: Spacing.md,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
    backgroundColor: 'transparent',
    ...Platform.select({
      ios: {
        shadowColor: Colors.deepTeal,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: {
        elevation: 10,
      },
      web: {
        boxShadow: '0px -4px 12px rgba(9, 107, 104, 0.15)',
      }
    }),
  },
  sheetHeader: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xs,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: 'rgba(144, 209, 202, 0.3)',
    ...Platform.select({
      ios: {
        backgroundColor: 'rgba(232, 245, 243, 0.9)',
      },
      android: {
        backgroundColor: 'rgba(232, 245, 243, 0.95)',
      },
      web: {
        backgroundColor: 'rgba(232, 245, 243, 0.7)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }
    }),
  },
  sheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: 'rgba(9, 107, 104, 0.25)',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: Spacing.sm,
  },
  stickyFilterContainer: {
    paddingBottom: Spacing.sm,
    zIndex: 10,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: 'rgba(144, 209, 202, 0.3)',
    ...Platform.select({
      ios: {
        backgroundColor: 'rgba(232, 245, 243, 0.95)',
      },
      android: {
        backgroundColor: 'rgba(232, 245, 243, 0.95)',
      },
      web: {
        backgroundColor: 'rgba(232, 245, 243, 0.7)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }
    }),
  },
  sheetBody: {
    flex: 1,
    minHeight: 400,
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: 'rgba(144, 209, 202, 0.3)',
    ...Platform.select({
      ios: {
        backgroundColor: 'rgba(232, 245, 243, 0.9)',
      },
      android: {
        backgroundColor: 'rgba(232, 245, 243, 0.95)',
      },
      web: {
        backgroundColor: 'rgba(232, 245, 243, 0.7)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }
    }),
  },
  supplierList: {
    marginTop: Spacing.sm,
  },
  viewAllButton: {
    backgroundColor: Colors.deepTeal,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    alignItems: 'center',
  },
  viewAllText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  bottomPadding: {
    height: 100,
  },
});
