import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Animated, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import DeviceFrame from '@/app/components/DeviceFrame';

export default function AgentMenu() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const panelWidth = Math.round(width * 0.8);
  const translateX = React.useRef(new Animated.Value(-panelWidth)).current;

  React.useEffect(() => {
    Animated.timing(translateX, { toValue: 0, duration: 180, useNativeDriver: true }).start();
  }, [translateX]);

  const close = React.useCallback(() => {
    Animated.timing(translateX, { toValue: -panelWidth, duration: 160, useNativeDriver: true }).start(({ finished }) => {
      if (finished) router.back();
    });
  }, [panelWidth, router, translateX]);
  return (
    <DeviceFrame>
      <View style={styles.container}>
        {/* 右侧遮罩，点击关闭 */}
        <Pressable style={styles.backdrop} onPress={close} />

        {/* 左侧抽屉 */}
        <Animated.View style={[styles.drawer, { width: panelWidth, transform: [{ translateX }] }]}>        
        <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
          {/* 顶部 */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>玥汐</Text>
            <View style={{ flexDirection:'row', gap:12 }}>
              <Pressable style={styles.headerBtn}><Text style={styles.headerBtnText}>🔔</Text></Pressable>
              <Pressable style={styles.headerBtn}><Text style={styles.headerBtnText}>🔍</Text></Pressable>
            </View>
          </View>

          {/* 搜索 + 新建对话 */}
          <View style={{ paddingHorizontal: 16 }}>
            <View style={styles.searchWrap}>
              <Text style={styles.searchIcon}>🔎</Text>
              <TextInput placeholder="搜索助手/对话" placeholderTextColor="#6B7280" style={styles.searchInput} />
            </View>
            <Pressable style={styles.newDialog}>
              <Text style={{ fontSize:16 }}>➕</Text>
              <Text style={styles.newDialogText}>新建对话</Text>
            </Pressable>
          </View>

          {/* 我的智能体列表 */}
          <View style={{ paddingHorizontal: 16, marginTop: 12 }}>
            <Text style={styles.section}>我的智能体</Text>
            {[
              { name:'SWOT分析师', color:'#8B5CF6', emoji:'📊' },
              { name:'写作助手', color:'#EC4899', emoji:'✍️' },
              { name:'代码专家', color:'#10B981', emoji:'💻' },
              { name:'翻译助手', color:'#F59E0B', emoji:'🌐' },
            ].map(({ name, color, emoji }) => (
              <Pressable key={name} style={styles.row} onPress={() => router.push('/(tabs)/agent/chat')}>
                <View style={[styles.rowIcon,{ backgroundColor: color }]}><Text style={{ fontSize:16 }}>{emoji}</Text></View>
                <Text style={styles.rowText}>{name}</Text>
                <View style={{ flex:1 }} />
                <Pressable style={styles.dotBtn}><Text style={{ color:'#9CA3AF' }}>⋯</Text></Pressable>
              </Pressable>
            ))}
          </View>

          {/* 分类 Tabs */}
          <View style={{ paddingHorizontal: 16, marginTop: 8 }}>
            <Text style={styles.section}>分类</Text>
            <View style={styles.chips}>
              {['今天','一周','置顶','草稿','收藏'].map((t,idx)=> (
                <Pressable key={t} style={[styles.chip, idx===0 && styles.chipActive]}>
                  <Text style={[styles.chipText, idx===0 && styles.chipTextActive]}>{t}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* 内容卡片示例 */}
          <View style={{ paddingHorizontal: 16, marginTop: 8, gap: 10 }}>
            {[1,2].map(i => (
              <View key={i} style={styles.card}>
                <Text style={styles.cardTitle}>《鲛人与海的距离》</Text>
                <Text style={styles.cardDesc} numberOfLines={2}>（纪实短篇）在海平面以下 200 米处，海水的颜色像夜一样深……</Text>
                <View style={{ flexDirection:'row', justifyContent:'space-between', marginTop:8 }}>
                  <Text style={styles.cardMeta}>2 小时前</Text>
                  <Text style={styles.cardMeta}>评论 32 · 赞 1.2k</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
        </Animated.View>
      </View>
    </DeviceFrame>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  backdrop: { position:'absolute', top:0, bottom:0, left:0, right:0, backgroundColor:'rgba(0,0,0,0.45)' },
  drawer: { position:'absolute', top:0, bottom:0, left:0, backgroundColor:'#000' },
  header: { paddingTop: 44, paddingHorizontal: 16, paddingBottom: 12, flexDirection:'row', alignItems:'center', justifyContent:'space-between' },
  headerTitle: { color:'#fff', fontSize:18, fontWeight:'700' },
  headerBtn: { padding:8, borderRadius:20, backgroundColor:'rgba(255,255,255,0.06)' },
  headerBtnText: { color:'#E5E7EB' },
  searchWrap: { position:'relative', marginTop: 4 },
  searchIcon: { position:'absolute', left:12, top:10, color:'#6B7280' },
  searchInput: { backgroundColor:'rgba(31,41,55,0.6)', borderWidth:1, borderColor:'#1F2937', color:'#fff', borderRadius:12, paddingVertical:10, paddingLeft:36, paddingRight:12 },
  newDialog: { marginTop: 10, height: 40, borderRadius: 10, backgroundColor:'rgba(255,255,255,0.06)', alignItems:'center', justifyContent:'center', flexDirection:'row', gap:8, borderWidth:1, borderColor:'rgba(255,255,255,0.08)' },
  newDialogText: { color:'#E5E7EB', fontWeight:'600' },
  section: { color:'#9CA3AF', marginTop: 16, marginBottom: 8 },
  row: { flexDirection:'row', alignItems:'center', backgroundColor:'rgba(31,41,55,0.5)', padding:12, borderRadius:12, marginBottom:8, borderWidth:1, borderColor:'rgba(255,255,255,0.06)' },
  rowIcon: { width:28, height:28, borderRadius:8, alignItems:'center', justifyContent:'center', marginRight:12 },
  rowText: { color:'#fff' },
  dotBtn: { paddingHorizontal:8, paddingVertical:4, borderRadius:8 },
  chips: { flexDirection:'row', flexWrap:'wrap', gap:8 },
  chip: { paddingHorizontal:12, paddingVertical:6, borderRadius:16, backgroundColor:'#111827', borderWidth:1, borderColor:'#1F2937' },
  chipActive: { backgroundColor:'rgba(232,212,168,0.16)', borderColor:'rgba(232,212,168,0.35)' },
  chipText: { color:'#9CA3AF', fontSize:12 },
  chipTextActive: { color:'#E8D4A8' },
  card: { backgroundColor:'#0F172A', borderRadius:12, padding:12, borderWidth:1, borderColor:'#1F2937' },
  cardTitle: { color:'#fff', fontWeight:'700', marginBottom:6 },
  cardDesc: { color:'#D1D5DB', fontSize:12, lineHeight:18 },
  cardMeta: { color:'#6B7280', fontSize:12 },
});


