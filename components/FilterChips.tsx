import { FilterChip } from '@/data/mockHome';
import { Colors, Radius, Spacing } from '@/theme';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

interface FilterChipsProps {
    chips: FilterChip[];
    onChipPress?: (chipId: string) => void;
}

export default function FilterChips({ chips, onChipPress }: FilterChipsProps) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            style={styles.container}
        >
            {chips.map((chip) => (
                <TouchableOpacity
                    key={chip.id}
                    style={[
                        styles.chip,
                        chip.active ? styles.chipActive : styles.chipInactive,
                    ]}
                    onPress={() => onChipPress?.(chip.id)}
                    activeOpacity={0.7}
                >
                    <Text
                        style={[
                            styles.chipText,
                            chip.active ? styles.chipTextActive : styles.chipTextInactive,
                        ]}
                    >
                        {chip.label}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: Spacing.lg,
    },
    scrollContent: {
        flexDirection: 'row-reverse', // RTL - start from right
        gap: Spacing.sm,
        paddingVertical: Spacing.xs,
    },
    chip: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: Radius.full,
        borderWidth: 1,
    },
    chipActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    chipInactive: {
        backgroundColor: Colors.white,
        borderColor: Colors.softTeal,
    },
    chipText: {
        fontSize: 14,
        fontWeight: '500',
    },
    chipTextActive: {
        color: Colors.white,
    },
    chipTextInactive: {
        color: Colors.darkText,
    },
});
