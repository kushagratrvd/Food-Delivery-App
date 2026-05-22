import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';

import { useAuth } from '../context/AuthContext';
import { ZOMATO_RED } from '../styles/colors';

const profileItems = [
    { icon: 'location-outline', label: 'Home address', value: 'Food Court, Lucknow' },
    { icon: 'call-outline', label: 'Phone', value: '' },
    { icon: 'wallet-outline', label: 'Wallet balance', value: 'Rs 500' },
    { icon: 'star-outline', label: 'Loyalty points', value: '500 points' },
    { icon: 'heart-outline', label: 'Favorite cuisine', value: 'North Indian, Mexican' },
    { icon: 'time-outline', label: 'Usual delivery slot', value: '1:00 PM - 8:00 PM' },
];

export default function ProfileScreen() {
    const navigation = useNavigation<any>();
    const { userName, userPhone } = useAuth();

    const items = profileItems.map(i => i.label === 'Phone' ? { ...i, value: userPhone || '+91 1234567890' } : i);

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{userName.charAt(0).toUpperCase()}</Text>
                </View>
                <Text style={styles.name}>{userName}</Text>
                <Text style={styles.email}>{userPhone || 'example@user.dev'}</Text>
                <Pressable style={styles.menuButton} onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
                    <Ionicons name="menu" size={20} color="#111827" />
                </Pressable>
            </View>

            {items.map((item) => (
                <View key={item.label} style={styles.card}>
                    <View style={styles.icon}>
                        <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={21} color={ZOMATO_RED} />
                    </View>
                    <View style={styles.copy}>
                        <Text style={styles.label}>{item.label}</Text>
                        <Text style={styles.value}>{item.value}</Text>
                    </View>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fffaf7' },
    content: { padding: 20, gap: 12, paddingBottom: 28 },
    header: { alignItems: 'center', paddingVertical: 18 },
    avatar: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: ZOMATO_RED,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuButton: {
        position: 'absolute',
        left: 20,
        top: 18,
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: { color: '#fff', fontSize: 34, fontWeight: '900' },
    name: { color: '#1f2937', fontSize: 26, fontWeight: '900', marginTop: 18 },
    email: { color: '#64748b', marginTop: 6 },
    button: {
        marginTop: 20,
        backgroundColor: ZOMATO_RED,
        borderRadius: 8,
        paddingHorizontal: 18,
        paddingVertical: 13,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    buttonText: { color: '#fff', fontWeight: '900' },
    card: {
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#f0e3da',
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    icon: {
        width: 42,
        height: 42,
        borderRadius: 8,
        backgroundColor: '#fff0e9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    copy: { flex: 1 },
    label: { color: '#64748b', fontWeight: '800' },
    value: { color: '#1f2937', fontSize: 16, fontWeight: '900', marginTop: 4 },
});
