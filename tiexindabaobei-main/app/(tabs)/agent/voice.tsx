import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';

type VoiceItem = { id: string; name: string; gender: '男'|'女'; age: string; tone: string };

export default function VoicePickerScreen() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = React.useState<'official'|'my'>('official');
  const [gender, setGender] = React.useState<'all'|'male'|'female'>('all');

  const voices: VoiceItem[] = [
    { id:'1', name:'少年英音', gender:'男', age:'少年', tone:'英气' },
    { id:'2', name:'科技学者', gender:'男', age:'成年', tone:'沉稳' },
    { id:'3', name:'娇俏甜心', gender:'女', age:'少年', tone:'灵萌' },
    { id:'4', name:'元气少女', gender:'女', age:'青年', tone:'元气' },
  ];
  const filtered = voices.filter(v => gender==='all' ? true : gender==='male' ? v.gender==='男' : v.gender==='女');

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: Math.max(8, insets.top) }]}>
        <Pressable style={styles.iconBtn} onPress={()=>router.back()}><Feather name="arrow-left" size={18} color="#fff"/></Pressable>
        <Text style={styles.headerTitle}>创建声音素材</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView style={{ flex:1 }} contentContainerStyle={{ padding:16, paddingBottom: insets.bottom + 80 }}>
        <View style={styles.voiceBox}><Text style={styles.voiceHint}>从音色库添加音色试音吧</Text></View>

        <View style={styles.tabsRow}>
          {(['official','my'] as const).map(t => (
            <Pressable key={t} onPress={()=>setTab(t)}>
              <Text style={[styles.tabText, tab===t && styles.tabTextActive]}>{t==='official'?'官方音色库':'我的素材'}</Text>
            </Pressable>
          ))}
        </View>

        {tab==='official' ? (
          <>
            <View style={styles.filters}>
              {(['all','male','female'] as const).map(g => (
                <Pressable key={g} onPress={()=>setGender(g)} style={[styles.filterChip, gender===g && styles.filterChipActive]}>
                  <Text style={[styles.filterText, gender===g && styles.filterTextActive]}>{g==='all'?'全部性别': g==='male'?'男':'女'}</Text>
                </Pressable>
              ))}
              <Pressable style={{ marginLeft: 'auto', flexDirection:'row', alignItems:'center', gap:6 }}>
                <Text style={{ color:'#9CA3AF', fontSize:12 }}>全部年龄</Text>
                <Feather name="chevron-down" size={14} color="#9CA3AF" />
              </Pressable>
            </View>

            <View style={{ gap:10 }}>
              {filtered.map(v => (
                <View key={v.id} style={styles.voiceItem}>
                  <View style={styles.voiceIcon}><Feather name="bar-chart-2" size={18} color="#E8D4A8"/></View>
                  <View style={{ flex:1 }}>
                    <Text style={{ color:'#fff', marginBottom:4 }}>{v.name}</Text>
                    <View style={{ flexDirection:'row', gap:6 }}>
                      <Text style={styles.tag}>{v.gender}</Text>
                      <Text style={styles.tag}>{v.age}</Text>
                      <Text style={styles.tag}>{v.tone}</Text>
                    </View>
                  </View>
                  <Pressable style={{ padding:6 }}><Feather name="plus" size={18} color="#fff"/></Pressable>
                </View>
              ))}
            </View>
          </>
        ) : (
          <View style={{ alignItems:'center', paddingVertical:64 }}>
            <Text style={{ color:'#9CA3AF' }}>这里空空的</Text>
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
  voiceBox: { backgroundColor:'#111827', borderRadius:12, padding:12, borderWidth:1, borderColor:'#1F2937', marginBottom:12 },
  voiceHint: { color:'#6B7280', fontSize:12 },
  tabsRow: { flexDirection:'row', justifyContent:'center', gap:24, marginBottom:12 },
  tabText: { color:'#6B7280', paddingBottom:6 },
  tabTextActive: { color:'#fff', borderBottomWidth:2, borderBottomColor:'#E8D4A8' },
  filters: { flexDirection:'row', alignItems:'center', gap:8, marginBottom:12 },
  filterChip: { paddingHorizontal:12, paddingVertical:6, borderRadius:16, backgroundColor:'#111827', borderWidth:1, borderColor:'#1F2937' },
  filterChipActive: { backgroundColor:'rgba(232,212,168,0.2)', borderColor:'rgba(232,212,168,0.35)' },
  filterText: { color:'#9CA3AF', fontSize:12 },
  filterTextActive: { color:'#E8D4A8' },
  voiceItem: { flexDirection:'row', alignItems:'center', gap:12, backgroundColor:'#0F172A', borderWidth:1, borderColor:'#1F2937', borderRadius:12, padding:12 },
  voiceIcon: { width:40, height:40, borderRadius:8, alignItems:'center', justifyContent:'center', backgroundColor:'rgba(232,212,168,0.18)' },
  tag: { color:'#9CA3AF', fontSize:10, backgroundColor:'#111827', paddingHorizontal:6, paddingVertical:2, borderRadius:6 },
  bottom: { position:'absolute', left:0, right:0, bottom:0, paddingHorizontal:16 },
  primary: { height:44, borderRadius:22, backgroundColor:'#F59E0B', alignItems:'center', justifyContent:'center' },
  primaryText: { color:'#0B0B0B', fontWeight:'800' },
});


