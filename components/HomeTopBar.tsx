import { Colors, Radius, Spacing } from '@/theme';
import { Bell, Search } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';



interface HomeTopBarProps {
    onSearchPress?: () => void;
    onNotificationPress?: () => void;
}

export default function HomeTopBar({
    onSearchPress,
    onNotificationPress
}: HomeTopBarProps) {
    return (
        <View style={styles.container}>
            {/* Logo area replaced with empty space or branding text if needed, currently empty as requested */}
            <View style={{ flex: 1 }} />

            {/* Icons Section - Search, Bell */}
            <View style={styles.rightSection}>
                <TouchableOpacity style={styles.iconButton} onPress={onSearchPress}>
                    <Search size={22} color={Colors.deepTeal} strokeWidth={2.5} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.iconButton} onPress={onNotificationPress}>
                    <Bell size={22} color={Colors.deepTeal} strokeWidth={2.5} />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row-reverse', // RTL
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        paddingTop: Spacing.xxl,
    },
    iconButton: {
        width: 44,
        height: 44,
        borderRadius: Radius.md,
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    rightSection: {
        flexDirection: 'row-reverse', // RTL
        alignItems: 'center',
        gap: Spacing.md,
    },
});
