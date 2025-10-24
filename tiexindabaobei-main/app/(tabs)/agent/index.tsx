import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import DeviceFrame from '@/app/components/DeviceFrame';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AgentHome() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <DeviceFrame>
      <View style={[styles.container, { paddingTop: Math.max(12, insets.top + 4) }]}>
        {/* 顶部栏 */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.push('/(tabs)/agent/menu')}
            style={styles.headerIcon}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            accessibilityRole="button"
            accessibilityLabel="open-menu"
          >
            <Feather name="menu" size={20} color="#fff" />
          </Pressable>

          <Pressable style={styles.centerName}>
            <Text style={styles.appName}>元宝</Text>
            <Text style={styles.modelName}>DeepSeek ▾</Text>
          </Pressable>

          <View style={styles.headerActions}>
            <Pressable style={styles.headerIcon}><Feather name="volume-x" size={18} color="#E5E7EB" /></Pressable>
            <Pressable style={styles.headerIcon}><Feather name="phone" size={18} color="#E5E7EB" /></Pressable>
            <Pressable style={styles.headerIcon}><Feather name="eye-off" size={18} color="#E5E7EB" /></Pressable>
          </View>
        </View>

        {/* 大标题 */}
        <Text style={styles.title}>Hi，今天从哪里开始？</Text>

        {/* 创建智能体卡片 */}
        <Pressable style={styles.createCard} onPress={() => router.push('/(tabs)/agent/create')}>
          <View style={styles.createLeft}>
            <View style={styles.createIcon}><Text style={styles.plus}>＋</Text></View>
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.cardTitle}>创建 AI 智能体</Text>
              <Text style={styles.cardSub}>打造你的专属智能助手</Text>
            </View>
          </View>
          <View style={styles.cta}><Text style={styles.ctaText}>去创建</Text></View>
        </Pressable>
      </View>
    </DeviceFrame>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', paddingHorizontal: 16 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerIcon: { padding: 8, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.08)' },
  centerName: { alignItems: 'flex-start' },
  appName: { color: '#fff', fontSize: 18, fontWeight: '700', lineHeight: 22 },
  modelName: { color: '#9CA3AF', fontSize: 12, marginTop: 2, lineHeight: 16 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { color: '#fff', fontSize: 32, fontWeight: '800', lineHeight: 40, marginTop: 24, letterSpacing: 0.2 },
  createCard: { marginTop: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'rgba(79,70,229,0.32)', borderRadius: 18, paddingVertical: 16, paddingHorizontal: 18, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  createLeft: { flexDirection: 'row', alignItems: 'center' },
  createIcon: { width: 54, height: 54, borderRadius: 14, backgroundColor: '#6C5CE7', alignItems: 'center', justifyContent: 'center' },
  plus: { color: '#fff', fontSize: 24, fontWeight: '800' },
  cardTitle: { color: '#fff', fontWeight: '800', fontSize: 17, lineHeight: 22 },
  cardSub: { color: '#D1D5DB', marginTop: 4, fontSize: 12, lineHeight: 16 },
  cta: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.14)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  ctaText: { color: '#fff', fontWeight: '700' },
});


