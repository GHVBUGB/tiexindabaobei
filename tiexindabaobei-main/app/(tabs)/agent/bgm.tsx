import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

type Track = { id:number; name:string; category:string; duration:string; tags:string[] };

export default function BackgroundMusicScreen() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = React.useState<'official'|'my'>('official');
  const [filter, setFilter] = React.useState('全部分类');

  const categories = ['全部分类','氛围','轻音乐','电子','古风','钢琴'];
  const tracks: Track[] = [
    { id:1, name:'星河漫步', category:'氛围', duration:'3:25', tags:['放松','治愈'] },
    { id:2, name:'午后时光', category:'轻音乐', duration:'2:48', tags:['温馨','舒缓'] },
  ];

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: Math.max(8, insets.top) }]}>
        <Pressable style={styles.iconBtn} onPress={()=>router.back()}><Feather name="arrow-left" size={18} color="#fff"/></Pressable>
        <Text style={styles.headerTitle}>聊天背景音乐</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView style={{ flex:1 }} contentContainerStyle={{ padding:16, paddingBottom: insets.bottom + 90 }}>
        <View style={styles.searchWrap}>
          <Feather name="search" size={16} color="#6B7280" style={{ position:'absolute', left:12, top:12 }} />
          <TextInput placeholder="搜索背景音乐" placeholderTextColor="#6B7280" style={styles.search} />
        </View>

        <View style={styles.tabsRow}>
          {(['official','my'] as const).map(t => (
            <Pressable key={t} onPress={()=>setTab(t)} style={{ flex:1, alignItems:'center' }}>
              <Text style={[styles.tabText, tab===t && styles.tabTextActive]}>{t==='official'?'官方音乐库':'我的音乐'}</Text>
              {tab===t && <View style={styles.tabUnderline} />}
            </Pressable>
          ))}
        </View>

        {tab==='official' ? (
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical:8 }}>
              <View style={{ flexDirection:'row', gap:8 }}>
                {categories.map(c => (
                  <Pressable key={c} onPress={()=>setFilter(c)} style={[styles.catChip, filter===c && styles.catChipActive]}>
                    <Text style={[styles.catText, filter===c && styles.catTextActive]}>{c}</Text>
                  </Pressable>
                ))}
              </View>
            </ScrollView>

            <View style={{ gap:10 }}>
              {tracks.map(t => (
                <View key={t.id} style={styles.trackItem}>
                  <View style={styles.trackIcon}><Feather name="music" size={18} color="#E8D4A8"/></View>
                  <View style={{ flex:1 }}>
                    <View style={{ flexDirection:'row', alignItems:'center', gap:8 }}>
                      <Text style={{ color:'#fff' }}>{t.name}</Text>
                      <Text style={{ color:'#9CA3AF', fontSize:12 }}>{t.duration}</Text>
                    </View>
                    <View style={{ flexDirection:'row', gap:6, marginTop:4 }}>
                      <Text style={styles.tag}>{t.category}</Text>
                      {t.tags.map((tg, i)=>(<Text key={i} style={styles.tag}>{tg}</Text>))}
                    </View>
                  </View>
                  <Pressable style={{ padding:8 }}><Feather name="play" size={18} color="#fff"/></Pressable>
                  <Pressable style={{ padding:8 }}><Feather name="plus" size={18} color="#fff"/></Pressable>
                </View>
              ))}
            </View>
          </>
        ) : (
          <View style={{ paddingVertical:24 }}>
            <Pressable style={styles.uploadCard}>
              <Feather name="plus" size={20} color="#E8D4A8" />
              <Text style={{ color:'#E8D4A8', marginTop:6 }}>上传我的音乐</Text>
              <Text style={{ color:'#6B7280', fontSize:12, marginTop:4 }}>支持 MP3、WAV，最大 10MB</Text>
            </Pressable>
            <View style={{ alignItems:'center', marginTop:24 }}>
              <Text style={{ color:'#6B7280' }}>暂无音乐</Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={[styles.bottom, { paddingBottom: Math.max(12, insets.bottom + 8) }]}>
        <Pressable onPress={()=>router.back()} style={styles.primary}><Text style={styles.primaryText}>完成</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#000' },
  header: { flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingHorizontal:16, paddingBottom:8 },
  iconBtn: { width:36, height:36, borderRadius:18, backgroundColor:'rgba(255,255,255,0.08)', alignItems:'center', justifyContent:'center' },
  headerTitle: { color:'#fff', fontSize:16, fontWeight:'700' },
  searchWrap: { position:'relative' },
  search: { backgroundColor:'#111827', borderRadius:20, paddingLeft:36, paddingRight:12, paddingVertical:8, color:'#fff', borderWidth:1, borderColor:'#1F2937' },
  tabsRow: { flexDirection:'row', borderBottomWidth:1, borderBottomColor:'#1F2937', marginTop:12 },
  tabText: { color:'#6B7280', paddingBottom:8 },
  tabTextActive: { color:'#fff' },
  tabUnderline: { position:'absolute', bottom:-1, height:2, width:64, backgroundColor:'#E8D4A8' },
  catChip: { paddingHorizontal:12, paddingVertical:6, borderRadius:16, backgroundColor:'#111827', borderWidth:1, borderColor:'#1F2937' },
  catChipActive: { backgroundColor:'rgba(232,212,168,0.2)', borderColor:'rgba(232,212,168,0.35)' },
  catText: { color:'#9CA3AF', fontSize:12 },
  catTextActive: { color:'#E8D4A8' },
  trackItem: { flexDirection:'row', alignItems:'center', gap:12, backgroundColor:'#0F172A', borderWidth:1, borderColor:'#1F2937', borderRadius:12, padding:12 },
  trackIcon: { width:40, height:40, borderRadius:8, alignItems:'center', justifyContent:'center', backgroundColor:'rgba(232,212,168,0.18)' },
  tag: { color:'#9CA3AF', fontSize:10, backgroundColor:'#111827', paddingHorizontal:6, paddingVertical:2, borderRadius:6 },
  uploadCard: { alignItems:'center', justifyContent:'center', borderRadius:12, borderWidth:1, borderColor:'#1F2937', padding:16, backgroundColor:'#0F172A' },
  bottom: { position:'absolute', left:0, right:0, bottom:0, paddingHorizontal:16 },
  primary: { height:44, borderRadius:22, backgroundColor:'#8B7355', alignItems:'center', justifyContent:'center' },
  primaryText: { color:'#fff', fontWeight:'700' },
});


