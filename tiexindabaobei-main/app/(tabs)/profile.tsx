import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import DeviceFrame from '@/app/components/DeviceFrame';

export default function ProfileScreen() {
  return (
    <DeviceFrame>
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {/* 顶部操作 */}
        <View style={styles.topActions}>
          <Pressable style={styles.actionBtn}><Feather name="award" size={20} color="#fff" /></Pressable>
          <Pressable style={styles.actionBtn}><Feather name="settings" size={20} color="#fff" /></Pressable>
        </View>

        {/* 头像信息 */}
        <View style={styles.header}>
          <View style={styles.avatar}><Image source={{ uri:'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop' }} style={{ width:'100%', height:'100%' }} /></View>
          <View style={{ flex:1 }}>
            <Text style={styles.name}>小星星4RuMzX5z</Text>
            <Text style={styles.uid}>UID: 111638217</Text>
          </View>
        </View>

        {/* 统计 */}
        <View style={styles.stats}>
          {['订阅者','订阅','被连接','被关注'].map((label,idx)=> (
            <View key={idx} style={{ alignItems:'center' }}>
              <Text style={styles.statNum}>0</Text>
              <Text style={styles.statLabel}>{label}</Text>
            </View>
          ))}
          <Pressable style={{ padding:8 }}><Feather name="edit-2" size={16} color="#fff" /></Pressable>
        </View>

        {/* 会员卡 */}
        <View style={styles.memberCard}>
          <Text style={styles.memberTitle}>开通星月卡</Text>
          <Text style={styles.memberDesc}>无限聊天 • 更多高级回复 • 增强记忆 • 免广告</Text>
          <Pressable style={styles.memberBtn}><Text style={styles.memberBtnText}>立即开通</Text></Pressable>
        </View>

        {/* 功能按钮 */}
        <View style={styles.featureRow}>
          <Pressable style={styles.featureBtn}><View style={styles.featureIcon}><Text>🌙</Text></View><Text style={styles.featureText}>星穹笔记计划</Text><View style={styles.new}><Text style={styles.newText}>New</Text></View></Pressable>
          <Pressable style={styles.featureBtn}><View style={[styles.featureIcon,{ backgroundColor:'#3B82F6' }]}><Text>📅</Text></View><Text style={styles.featureText}>星野周边</Text><View style={styles.new}><Text style={styles.newText}>New</Text></View></Pressable>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}><Text style={styles.tabActive}>橱窗</Text><Text style={styles.tab}>动态</Text><Text style={styles.tab}>橱窗</Text></View>

        {/* 简单网格 */}
        <View style={styles.grid}>
          {[1].map(i => (
            <View key={i} style={styles.gridItem}>
              <Image source={{ uri:'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop' }} style={{ width:'100%', height:'100%' }} contentFit="cover" />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
    </DeviceFrame>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#000' },
  topActions: { position:'absolute', right:16, top:56, flexDirection:'row', gap:12, zIndex:10 },
  actionBtn: { padding:8 },
  header: { flexDirection:'row', gap:16, paddingTop:96, paddingHorizontal:16, alignItems:'center' },
  avatar: { width:80, height:80, borderRadius:16, overflow:'hidden', backgroundColor:'#374151' },
  name: { color:'#fff', fontSize:16, fontWeight:'600' },
  uid: { color:'#9CA3AF', fontSize:12, marginTop:4 },
  stats: { flexDirection:'row', justifyContent:'space-between', alignItems:'center', paddingHorizontal:16, marginTop:16 },
  statNum: { color:'#fff', fontSize:16, fontWeight:'600' },
  statLabel: { color:'#9CA3AF', fontSize:12 },
  memberCard: { backgroundColor:'rgba(79,70,229,0.2)', borderRadius:12, padding:16, margin:16 },
  memberTitle: { color:'#fff', fontSize:16, fontWeight:'700', marginBottom:8 },
  memberDesc: { color:'#D1D5DB', fontSize:12, marginBottom:12 },
  memberBtn: { backgroundColor:'rgba(255,255,255,0.9)', alignSelf:'flex-start', paddingHorizontal:20, paddingVertical:8, borderRadius:20 },
  memberBtnText: { color:'#4F46E5', fontSize:14, fontWeight:'700' },
  featureRow: { flexDirection:'row', gap:12, paddingHorizontal:16, marginTop:8 },
  featureBtn: { flexDirection:'row', alignItems:'center', backgroundColor:'#374151', paddingHorizontal:16, paddingVertical:8, borderRadius:20, gap:8 },
  featureIcon: { width:20, height:20, borderRadius:10, backgroundColor:'#8B5CF6', alignItems:'center', justifyContent:'center' },
  featureText: { color:'#fff' },
  new: { backgroundColor:'#EF4444', paddingHorizontal:8, paddingVertical:2, borderRadius:10 },
  newText: { color:'#fff', fontSize:10, fontWeight:'700' },
  tabs: { flexDirection:'row', gap:24, borderBottomColor:'#374151', borderBottomWidth:1, marginTop:16, paddingHorizontal:16, paddingBottom:12 },
  tabActive: { color:'#fff', borderBottomColor:'#fff', borderBottomWidth:2, paddingBottom:12, fontWeight:'700' },
  tab: { color:'#6B7280', paddingBottom:12 },
  grid: { flexDirection:'row', flexWrap:'wrap', gap:4, padding:16 },
  gridItem: { width:'32%', aspectRatio:1, borderRadius:8, overflow:'hidden', backgroundColor:'#1F2937' },
});


