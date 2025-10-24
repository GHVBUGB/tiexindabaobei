import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import DeviceFrame from '@/app/components/DeviceFrame';

export default function AgentCreateScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const shortcut = (
    key: string,
    label: string,
    icon: JSX.Element,
    onPress?: () => void,
  ) => (
    <Pressable key={key} style={styles.shortcut} onPress={onPress}>
      <View style={styles.shortcutIcon}>{icon}</View>
      <Text style={styles.shortcutText}>{label}</Text>
    </Pressable>
  );

  return (
    <DeviceFrame>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
          {/* 顶部 Banner */}
          <LinearGradient
            colors={[ '#7a3d11', '#3a220e' ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.banner, { paddingTop: Math.max(16, insets.top + 8) }]}
          >
            <View style={styles.bannerTopRow}>
              <Pressable style={styles.bannerClose} onPress={() => router.back()}>
                <Text style={{ color:'#fff', fontSize:18 }}>✕</Text>
              </Pressable>
              <View style={styles.bannerPill}><Text style={styles.bannerPillText}>草稿箱</Text></View>
            </View>
            <Text style={styles.bannerTitle}>定制·星途札记</Text>
            <Text style={styles.bannerSub}>一本你与智能体的专属日记</Text>
          </LinearGradient>

          {/* 创建智能体 大卡片 */}
          <Pressable style={styles.bigCard} onPress={() => router.push('/(tabs)/agent/create-form')}>
            <View style={styles.bigCardIcon}><Feather name="sparkles" size={22} color="#0B0B0B" /></View>
            <View style={{ flex:1 }}>
              <Text style={styles.bigCardTitle}>创建智能体</Text>
              <Text style={styles.bigCardMeta}>本周剩余 (20/20)</Text>
            </View>
          </Pressable>

          {/* 快捷创建（缩小为一排四个） */}
          <View style={styles.shortcutRow}>
            {shortcut('video','创建视频', <Feather name="video" size={16} color="#E5E7EB" />)}
            {shortcut('image','创建图片', <Feather name="image" size={16} color="#E5E7EB" />)}
            {shortcut('audio','创建声音', <Feather name="activity" size={16} color="#E5E7EB" />)}
            {shortcut('text','创建字幕', <Feather name="type" size={16} color="#E5E7EB" />)}
          </View>

          {/* 更多创建 */}
          <Text style={styles.sectionTitle}>更多创建</Text>
          <View style={styles.grid}>
            {[
              { k:'post', label:'创建动态', icon:'edit-2' },
              { k:'fm', label:'创建FM', icon:'radio' },
              { k:'voice', label:'复刻音色', icon:'mic' },
              { k:'idea', label:'创建星念', icon:'star' },
              { k:'story', label:'创建故事', icon:'book' },
              { k:'group', label:'创建群聊', icon:'message-circle' },
            ].map(({ k, label, icon }) => (
              <Pressable key={k} style={styles.gridItem}>
                <View style={styles.gridIcon}><Feather name={icon as any} size={16} color="#E5E7EB" /></View>
                <Text style={styles.gridText}>{label}</Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </View>
    </DeviceFrame>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#000' },
  banner: { height: 180, paddingHorizontal: 16, justifyContent:'flex-end', paddingBottom: 16 },
  bannerTopRow: { position:'absolute', top: 12, left: 12, right: 12, flexDirection:'row', alignItems:'center', justifyContent:'space-between' },
  bannerClose: { width: 36, height: 36, borderRadius: 18, backgroundColor:'rgba(0,0,0,0.35)', alignItems:'center', justifyContent:'center' },
  bannerPill: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16, backgroundColor:'rgba(0,0,0,0.35)' },
  bannerPillText: { color:'#fff' },
  bannerTitle: { color:'#F3F4F6', fontSize: 22, fontWeight:'800' },
  bannerSub: { color:'#E5E7EB', marginTop: 4 },

  bigCard: { marginHorizontal: 16, marginTop: -24, backgroundColor:'#F3E7CF', borderRadius: 16, padding: 16, flexDirection:'row', alignItems:'center', gap: 12 },
  bigCardIcon: { width: 44, height: 44, borderRadius: 12, alignItems:'center', justifyContent:'center', backgroundColor:'#FFE082' },
  bigCardTitle: { color:'#0B0B0B', fontSize: 18, fontWeight:'800' },
  bigCardMeta: { color:'#5B5B5B', marginTop: 4 },

  shortcutRow: { flexDirection:'row', flexWrap:'wrap', justifyContent:'space-between', paddingHorizontal:16, marginTop: 16 },
  shortcut: { width: '23%', aspectRatio: 1, borderRadius: 14, backgroundColor:'#1A1A1A', borderWidth:1, borderColor:'#262626', alignItems:'center', justifyContent:'center' },
  shortcutIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor:'rgba(255,255,255,0.08)', alignItems:'center', justifyContent:'center', marginBottom: 6 },
  shortcutText: { color:'#E5E7EB', fontSize:11 },

  sectionTitle: { color:'#E5E7EB', marginTop: 20, marginBottom: 8, paddingHorizontal:16 },
  grid: { flexDirection:'row', flexWrap:'wrap', paddingHorizontal:16, justifyContent:'space-between', rowGap: 12 as any },
  gridItem: { width:'23%', aspectRatio: 1, borderRadius: 14, backgroundColor:'#121212', borderWidth:1, borderColor:'#262626', alignItems:'center', justifyContent:'center' },
  gridIcon: { width:22, height:22, borderRadius:6, backgroundColor:'rgba(255,255,255,0.08)', alignItems:'center', justifyContent:'center', marginBottom: 6 },
  gridText: { color:'#E5E7EB', fontSize:11 },
});


