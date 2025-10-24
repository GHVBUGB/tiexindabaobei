import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import DeviceFrame from '@/app/components/DeviceFrame';

interface Message { id: number; avatar: string; name: string; last: string; time: string; unread?: number; type?: 'system'|'user' }

export default function MessagesScreen() {
  const [items] = useState<Message[]>([
    { id:1, avatar:'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', name:'玥汐官方', last:'欢迎来到玥汐！开始你的创作之旅吧', time:'10:30', unread:1, type:'system' },
    { id:2, avatar:'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=100&h=100&fit=crop', name:'五条悟', last:'你的视频真的很棒！', time:'昨天', unread:2 },
  ]);

  return (
    <DeviceFrame>
    <View style={styles.container}>
      {/* 顶栏 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>消息</Text>
        <View style={{ flexDirection:'row', gap:12 }}>
          <Pressable style={styles.headerBtn}><Feather name="search" size={18} color="#9CA3AF" /></Pressable>
          <Pressable style={styles.headerBtn}><Feather name="more-horizontal" size={18} color="#9CA3AF" /></Pressable>
        </View>
      </View>

      {/* 系统通知快捷 */}
      <View style={styles.quickRow}>
        {['系统通知','@我的','赞和收藏','评论'].map((label,idx)=> (
          <Pressable key={idx} style={styles.quickBtn}>
            <Feather name={['bell','at-sign','thumbs-up','message-circle'][idx] as any} size={18} color={idx%2===0? '#E8D4A8':'#9CA3AF'} />
            <Text style={styles.quickText}>{label}</Text>
          </Pressable>
        ))}
      </View>

      {/* 列表 */}
      <ScrollView style={{ flex:1 }}>
        {items.map(m => (
          <Pressable key={m.id} style={styles.item}>
            <View style={styles.avatarWrap}>
              <Image source={{ uri:m.avatar }} style={styles.avatar} />
              {!!m.unread && <View style={styles.badge}><Text style={styles.badgeText}>{m.unread}</Text></View>}
            </View>
            <View style={{ flex:1 }}>
              <View style={styles.itemHead}>
                <View style={{ flexDirection:'row', alignItems:'center', gap:6 }}>
                  <Text style={styles.itemName}>{m.name}</Text>
                  {m.type==='system' && <Text style={styles.official}>官方</Text>}
                </View>
                <Text style={styles.itemTime}>{m.time}</Text>
              </View>
              <Text style={styles.itemLast} numberOfLines={1}>{m.last}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
    </DeviceFrame>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#000' },
  header: { paddingTop: 44, paddingHorizontal: 16, paddingBottom: 12, borderBottomColor:'#1F2937', borderBottomWidth:1, backgroundColor: 'rgba(0,0,0,0.95)', flexDirection:'row', alignItems:'center', justifyContent:'space-between' },
  headerTitle: { color:'#fff', fontSize:18, fontWeight:'700' },
  headerBtn: { padding:8, borderRadius:20 },
  quickRow: { flexDirection:'row', gap:8, padding:12 },
  quickBtn: { flex:1, alignItems:'center', backgroundColor:'rgba(31,41,55,0.5)', paddingVertical:12, borderRadius:12, gap:6 },
  quickText: { color:'#9CA3AF', fontSize:12 },
  item: { flexDirection:'row', gap:12, paddingHorizontal:16, paddingVertical:12, borderBottomColor:'#1F2937', borderBottomWidth:1 },
  avatarWrap: { position:'relative' },
  avatar: { width:48, height:48, borderRadius:24, borderWidth:1, borderColor:'#374151' },
  badge: { position:'absolute', right:-6, top:-6, backgroundColor:'#E8D4A8', borderRadius:10, minWidth:20, height:20, alignItems:'center', justifyContent:'center', paddingHorizontal:4 },
  badgeText: { color:'#000', fontSize:12, fontWeight:'700' },
  itemHead: { flexDirection:'row', alignItems:'center', justifyContent:'space-between', marginBottom:2 },
  itemName: { color:'#fff', fontSize:16, fontWeight:'600' },
  official: { color:'#E8D4A8', fontSize:10, backgroundColor:'rgba(232,212,168,0.2)', paddingHorizontal:6, paddingVertical:2, borderRadius:4 },
  itemTime: { color:'#6B7280', fontSize:12 },
  itemLast: { color:'#9CA3AF', fontSize:14 },
});


