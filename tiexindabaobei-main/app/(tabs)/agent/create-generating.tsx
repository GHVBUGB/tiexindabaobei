import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import DeviceFrame from '@/app/components/DeviceFrame';

export default function GeneratingPage() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  return (
    <DeviceFrame>
      <View style={styles.container}>
        <View style={[styles.topBar, { paddingTop: Math.max(8, insets.top) }]}> 
          <Pressable style={styles.iconBtn} onPress={() => router.back()}><Feather name="arrow-left" size={18} color="#E5E7EB"/></Pressable>
          <Text style={styles.title}>创建智能体</Text>
          <View style={{ width: 36 }} />
        </View>

        <View style={styles.centerBox}>
          <View style={styles.stars}>
            <Text style={styles.star}>✦</Text>
            <Text style={styles.star}>✦</Text>
            <Text style={styles.star}>✦</Text>
            <Text style={styles.star}>✦</Text>
          </View>
          <Text style={styles.progressText}>59% 正在生成中…先为我完善人设吧</Text>
        </View>

        <View style={styles.bottomDock}>
          <View style={styles.regenCard}><Text style={styles.regenText}>{'重新\n生成'}</Text></View>
          <View style={styles.card}><Text style={styles.cardText}>59%</Text></View>
          <View style={styles.card}><Text style={styles.cardText}>59%</Text></View>
          <View style={styles.card}><Text style={styles.cardText}>59%</Text></View>
        </View>
      </View>
    </DeviceFrame>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#000' },
  topBar: { flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingHorizontal:16, paddingBottom: 8 },
  iconBtn: { width:36, height:36, borderRadius:18, alignItems:'center', justifyContent:'center', backgroundColor:'rgba(255,255,255,0.06)' },
  title: { color:'#fff', fontSize:16, fontWeight:'700' },
  centerBox: { alignItems:'center', marginTop: 40 },
  stars: { flexDirection:'row', columnGap:18 } as any,
  star: { color:'#F5D487', fontSize:24 },
  progressText: { color:'#F5D487', marginTop:12 },
  bottomDock: { position:'absolute', left:0, right:0, bottom:0, padding:16, flexDirection:'row', alignItems:'center', columnGap:12 } as any,
  regenCard: { width:64, height:96, borderRadius:16, backgroundColor:'rgba(255,255,255,0.08)', alignItems:'center', justifyContent:'center' },
  regenText: { color:'#F5D487', textAlign:'center', fontWeight:'700' },
  card: { flex:1, height:96, borderRadius:16, backgroundColor:'rgba(255,255,255,0.08)', alignItems:'center', justifyContent:'center', borderWidth:1, borderColor:'rgba(255,255,255,0.12)' },
  cardText: { color:'#E5E7EB' },
});


