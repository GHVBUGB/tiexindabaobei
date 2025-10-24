import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput } from 'react-native';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import DeviceFrame from '@/app/components/DeviceFrame';

export default function ExploreScreen() {
  const [tab, setTab] = useState('精选');
  const tabs = ['精选','FM专栏','同人','趣味','工具'];

  const characters = [
    { id:1, name:'茉莉娜', image:'https://images.unsplash.com/photo-1697059172415-f1e08f9151bb?w=400&h=500&fit=crop' },
    { id:2, name:'宋峻纯', image:'https://images.unsplash.com/photo-1760578247202-af5180e23044?w=400&h=500&fit=crop' },
    { id:3, name:'商池州', image:'https://images.unsplash.com/photo-1700605295478-2478ac29d2ec?w=400&h=500&fit=crop' },
  ];

  return (
    <DeviceFrame>
    <View style={styles.container}>
      <ScrollView style={{ flex:1 }} contentContainerStyle={{ paddingBottom: 24 }}>
        {/* 搜索栏 */}
        <View style={styles.searchRow}>
          <Pressable style={styles.locationBtn}>
            <Text style={{ color:'#fff', fontSize:16 }}>北京</Text>
            <Feather name="chevron-down" size={16} color="#fff" />
          </Pressable>
          <View style={{ flex:1 }}>
            <Feather name="search" size={18} color="#6B7280" style={styles.searchIcon} />
            <TextInput placeholder="哪吒" placeholderTextColor="#6B7280" style={styles.searchInput} />
          </View>
        </View>

        {/* 功能卡片 */}
        <View style={styles.featureRow}>
          <Pressable style={styles.featureCard}>
            <View style={styles.featureHead}>
              <View style={styles.featureIcon}><Text style={{ fontSize:16 }}>💎</Text></View>
              <Text style={styles.featureTitle}>钻石榜</Text>
            </View>
            <View style={{ flexDirection:'row', marginLeft:-4 }}>
              {[1,2,3].map(i => (
                <View key={i} style={styles.miniAvatar}>
                  <Image source={{ uri:`https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop` }} style={{ width:'100%', height:'100%' }} />
                </View>
              ))}
            </View>
            <Feather name="chevron-right" size={20} color="#6B7280" style={styles.cardArrow} />
          </Pressable>

          <Pressable style={[styles.featureCard,{ backgroundColor:'rgba(61,47,31,0.8)', borderColor:'rgba(232,212,168,0.3)'}]}>
            <View style={styles.featureHead}>
              <Feather name="lock" size={20} color="#E8D4A8" />
              <Text style={styles.featureTitle}>星野市集</Text>
            </View>
            <View style={styles.beta}><Text style={styles.betaText}>Beta</Text></View>
            <Text style={{ color:'#9CA3AF', fontSize:12 }}>海量精品星念</Text>
            <Feather name="chevron-right" size={20} color="#6B7280" style={styles.cardArrow} />
          </Pressable>
        </View>

        {/* 分类 Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingHorizontal: 12 }}>
          <View style={{ flexDirection:'row', gap:24 }}>
            {tabs.map(t => (
              <Pressable key={t} onPress={()=>setTab(t)} style={[styles.tab, tab===t && styles.tabActive]}>
                <Text style={[styles.tabText, tab===t && styles.tabTextActive]}>{t}</Text>
                {t==='精选' && <Text style={{ color:'#EF4444', fontSize:12 }}>🔥</Text>}
                {t==='FM专栏' && <View style={styles.new}><Text style={styles.newText}>New</Text></View>}
              </Pressable>
            ))}
          </View>
        </ScrollView>

        {/* 横幅 */}
        <View style={{ paddingHorizontal:12, marginTop:12 }}>
          <Text style={{ color:'#fff', marginBottom: 10 }}>星途礼记-实体定制上线</Text>
          <View style={styles.banner}>
            <Image source={require('../../assets/design/e3582bdf53331b921d323d794018668390af347a.png')} style={{ width:'100%', height:192 }} contentFit="cover" />
            <View style={styles.bannerBadge}><Text style={{ color:'#fff', fontSize:12 }}>⏱️ 697</Text></View>
          </View>
        </View>

        {/* 话题 */}
        <View style={{ paddingHorizontal:12, marginTop:16 }}>
          <View style={styles.topicHead}><Text style={{ color:'#fff', fontSize:18 }}>#</Text><Text style={{ color:'#fff', marginLeft:8 }}>🌺花儿与少年们</Text></View>
          <Text style={{ color:'#9CA3AF', marginVertical:8 }}>出发！我的神仙阵容！</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={{ flexDirection:'row', gap:12 }}>
              {characters.map(c => (
                <View key={c.id} style={styles.characterCard}>
                  <Image source={{ uri:c.image }} style={{ width:'100%', height:'100%' }} contentFit="cover" />
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      </ScrollView>
    </View>
    </DeviceFrame>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#000' },
  searchRow: { flexDirection:'row', alignItems:'center', gap:8, paddingHorizontal:12, paddingTop:16 },
  locationBtn: { flexDirection:'row', alignItems:'center', gap:4 },
  searchIcon: { position:'absolute', left:16, top:12, zIndex:1 },
  searchInput: { backgroundColor:'rgba(31,41,55,0.5)', borderRadius:20, paddingLeft:48, paddingRight:16, paddingVertical:10, color:'#fff', fontSize:14 },
  featureRow: { flexDirection:'row', gap:12, paddingHorizontal:12, marginTop:12 },
  featureCard: { flex:1, backgroundColor:'rgba(31,41,55,0.8)', borderRadius:16, padding:16, borderWidth:1, borderColor:'#374151', position:'relative' },
  featureHead: { flexDirection:'row', alignItems:'center', gap:8, marginBottom:12 },
  featureIcon: { width:32, height:32, borderRadius:8, backgroundColor:'#3B82F6', alignItems:'center', justifyContent:'center' },
  featureTitle: { color:'#fff', fontSize:14 },
  miniAvatar: { width:28, height:28, borderRadius:14, overflow:'hidden', borderWidth:2, borderColor:'#374151', marginLeft:-4 },
  cardArrow: { position:'absolute', right:12, top:'50%' as any, marginTop:-10 },
  beta: { alignSelf:'flex-start', backgroundColor:'rgba(232,212,168,0.2)', paddingHorizontal:8, paddingVertical:2, borderRadius:4, marginBottom:8 },
  betaText: { color:'#E8D4A8', fontSize:12, fontWeight:'600' },
  tab: { flexDirection:'row', alignItems:'center', gap:6, paddingBottom:8 },
  tabActive: { borderBottomWidth:2, borderBottomColor:'#E8D4A8' },
  tabText: { color:'#6B7280', fontSize:14 },
  tabTextActive: { color:'#fff' },
  new: { backgroundColor:'#EC4899', paddingHorizontal:8, paddingVertical:2, borderRadius:10 },
  newText: { color:'#fff', fontSize:10, fontWeight:'700' },
  banner: { position:'relative', borderRadius:16, overflow:'hidden' },
  bannerBadge: { position:'absolute', right:12, top:12, backgroundColor:'rgba(0,0,0,0.6)', paddingHorizontal:10, paddingVertical:4, borderRadius:12 },
  topicHead: { flexDirection:'row', alignItems:'center', justifyContent:'space-between' },
  characterCard: { width:112, aspectRatio:3/4, borderRadius:16, overflow:'hidden' },
});


