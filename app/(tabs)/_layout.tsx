import { useClientOnlyValue } from '@/components/useClientOnlyValue';
import { Colors } from '@/theme';
import { Tabs } from 'expo-router';
import { Award, Droplet, HandHelping, User, Wallet } from 'lucide-react-native';
import React from 'react';
import { Image, View } from 'react-native';

// Import logos
const FLogo = require('@/assets/images/F.png');
const DropLogo = require('@/assets/images/Drop.png');

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.grayText,
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 0,
          elevation: 0,
          shadowColor: Colors.deepTeal,
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.05,
          shadowRadius: 12,
          height: 85,
          paddingTop: 8,
          paddingBottom: 25,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          marginTop: 4,
        },
        headerShown: useClientOnlyValue(false, false),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'الرئيسية',
          tabBarIcon: ({ color, focused }) => (
            <Image
              source={FLogo}
              style={{
                width: 26,
                height: 26,
                tintColor: color,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="rewards"
        options={{
          title: 'المكافآت',
          tabBarIcon: ({ color, focused }) => (
            <Award
              size={24}
              color={color}
              strokeWidth={focused ? 2.5 : 1.5}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          title: 'المحفظة',
          tabBarIcon: ({ color, focused }) => (
            <Wallet
              size={24}
              color={color}
              strokeWidth={focused ? 2.5 : 1.5}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="offers"
        options={{
          title: 'تبرع',
          tabBarIcon: ({ color, focused }) => (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <Droplet
                size={16}
                color={color}
                fill={focused ? color : 'transparent'}
                strokeWidth={focused ? 2.5 : 1.5}
                style={{ marginBottom: -5 }}
              />
              <HandHelping
                size={24}
                color={color}
                strokeWidth={focused ? 2.5 : 1.5}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'الملف',
          tabBarIcon: ({ color, focused }) => (
            <User
              size={24}
              color={color}
              strokeWidth={focused ? 2.5 : 1.5}
            />
          ),
        }}
      />
    </Tabs>
  );
}
