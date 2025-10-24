import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Image, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import DeviceFrame from '@/app/components/DeviceFrame';
import { api } from '@/src/services/api';

export default function CreateAvatarByAI() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [promptText, setPromptText] = React.useState('');
  const [autoPolish, setAutoPolish] = React.useState(true);
  const [referenceImageUri, setReferenceImageUri] = React.useState<string | null>(null);
  const [referenceImageBase64, setReferenceImageBase64] = React.useState<string | null>(null);
  const [activeStyleTab, setActiveStyleTab] = React.useState<'精选'|'最近'|'动漫'|'可爱'|'写实'|'创意'|'国风'>('精选');
  const [selectedStyles, setSelectedStyles] = React.useState<string[]>([]);

  const STYLE_TABS: Array<typeof activeStyleTab> = ['精选','最近','动漫','可爱','写实','创意','国风'];
  const STYLE_OPTIONS: Record<string, string[]> = {
    精选: ['漫画 II','主角','质感','经典','漫画','云梦泽','丹青'],
    最近: ['主角','质感','漫画 II'],
    动漫: ['动画','美漫','平涂','卡通','线稿','治愈','迪氏卡通','昭和'],
    可爱: ['毛绒','黑童话','洛丽塔','马卡龙','纯爱','多巴胺','繁花','甜梦'],
    写实: ['摄影','写真','港风','质感','写实韩漫','质然','真人','建模 II'],
    创意: ['传奇','哥特游戏','厚涂','魔幻','暗影','剪纸立绘','电子游戏','像素'],
    国风: ['云梦泽','玄幻','墨韵','丹青','梦华','水墨'],
  };

  const STYLE_IMAGES: any[] = [
    require('@/assets/design/897b0dd26c1fc258c7e446980f9094756bbfc381.png'),
    require('@/assets/design/a24e841cbec52088e6a370ae70a9e1c7d6f2679f.png'),
    require('@/assets/design/adc4f9ca669903fa7b82d734205c5de738358385.png'),
    require('@/assets/design/e3582bdf53331b921d323d794018668390af347a.png'),
  ];
  function pickThumb(name: string) {
    let sum = 0; for (let i = 0; i < name.length; i++) sum += name.charCodeAt(i);
    return STYLE_IMAGES[sum % STYLE_IMAGES.length];
  }

  function toggleStyle(styleName: string) {
    setSelectedStyles(prev => {
      const exists = prev.includes(styleName);
      if (exists) return prev.filter(s => s !== styleName);
      if (prev.length >= 5) return prev; // 最多5个
      return [...prev, styleName];
    });
  }

  async function handlePickReference() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (perm.status !== 'granted') return;
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.9, base64: true });
    if (!result.canceled) {
      setReferenceImageUri(result.assets[0].uri);
      if (result.assets[0].base64) setReferenceImageBase64(result.assets[0].base64);
    }
  }

  return (
    <DeviceFrame>
      <View style={styles.container}>
        <View style={[styles.topBar, { paddingTop: Math.max(8, insets.top) }]}> 
          <Pressable style={styles.iconBtn} onPress={() => router.back()}><Feather name="arrow-left" size={18} color="#E5E7EB"/></Pressable>
          <Text style={styles.title}>创建智能体形象</Text>
          <View style={{ width: 36 }} />
        </View>

        <ScrollView style={{ flex:1 }} contentContainerStyle={{ paddingHorizontal:16, paddingBottom: insets.bottom + 90 }}>
          <Text style={styles.sectionTitle}>添加画风</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap:8 }}>
            {STYLE_TABS.map(tab => (
              <Pressable key={tab} onPress={()=>setActiveStyleTab(tab)} style={[styles.tabChip, activeStyleTab===tab && styles.tabChipActive]}>
                <Text style={[styles.tabChipText, activeStyleTab===tab && styles.tabChipTextActive]}>{tab}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.styleGrid}>
            {(STYLE_OPTIONS[activeStyleTab] || []).map((name, idx) => {
              const active = selectedStyles.includes(name);
              const showNew = activeStyleTab === '精选' && (idx === 0 || idx === 2);
              return (
                <Pressable key={name} onPress={()=>toggleStyle(name)} style={[styles.styleCard, active && styles.styleCardActive]}>
                  <View style={styles.thumbWrap}>
                    {showNew && <View style={styles.badgeNew}><Text style={styles.badgeNewText}>New</Text></View>}
                    <Image source={pickThumb(name)} style={styles.styleThumbImg} resizeMode="cover" />
                    {active && (
                      <View style={styles.checkOverlay}><Feather name="check" size={12} color="#0B0B0B" /></View>
                    )}
                  </View>
                  <Text style={[styles.styleName, active && styles.styleNameActive]}>{name}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.sectionTitle}>形象描述</Text>
          <TextInput value={promptText} onChangeText={setPromptText} placeholder="(可选) 添加形象的详细描述，如五官、动作、服饰、背景等" placeholderTextColor="#6B7280" style={styles.textarea} multiline />
          <View style={{ flexDirection:'row', alignItems:'center', justifyContent:'flex-end', marginTop:6 }}>
            <Pressable onPress={()=>setAutoPolish(v=>!v as any)} style={styles.autoPolishRow}>
              <Feather name="magic" size={14} color="#E5E7EB" />
              <Text style={{ color:'#E5E7EB', marginLeft:6 }}>{autoPolish ? '自动润色 开' : '自动润色 关'}</Text>
            </Pressable>
          </View>

          <Text style={styles.sectionTitle}>形象参考图</Text>
          <Pressable style={styles.referenceBox} onPress={handlePickReference}>
            {referenceImageUri ? (
              <Image source={{ uri: referenceImageUri }} style={{ width:'100%', height:'100%' }} resizeMode="cover" />
            ) : (
              <Text style={{ color:'#9CA3AF' }}>点击添加一张参考图（可选）</Text>
            )}
          </Pressable>

          <Pressable
            disabled={selectedStyles.length===0}
            onPress={async ()=>{
              router.push('/(tabs)/agent/create-generating');
              try {
                const res = await api<{ imageDataUrl: string; prompt: string }>(
                  '/ai/generate-image',
                  {
                    method: 'POST',
                    body: JSON.stringify({
                      styles: selectedStyles,
                      prompt: promptText,
                      reference_image_base64: referenceImageBase64,
                      auto_polish: autoPolish,
                    }),
                  },
                );
                router.replace({ pathname: '/(tabs)/agent/create-form', params: { avatarUri: res.imageDataUrl } });
              } catch (e) {
                router.replace('/(tabs)/agent/create-form');
              }
            }}
            style={[styles.generateBtn, selectedStyles.length===0 && styles.generateBtnDisabled ]}
          >
            <Text style={styles.generateBtnText}>生成图片</Text>
          </Pressable>
        </ScrollView>
      </View>
    </DeviceFrame>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#000' },
  topBar: { flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingHorizontal:16, paddingBottom: 8 },
  iconBtn: { width:36, height:36, borderRadius:18, alignItems:'center', justifyContent:'center', backgroundColor:'rgba(255,255,255,0.06)' },
  title: { color:'#fff', fontSize:16, fontWeight:'700' },
  sectionTitle: { color:'#E5E7EB', marginTop: 12, marginBottom: 6 },
  textarea: { backgroundColor:'#0F172A', borderWidth:1, borderColor:'#1F2937', color:'#fff', borderRadius:12, paddingHorizontal:12, paddingVertical:10, textAlignVertical:'top' },
  tabChip: { paddingHorizontal:12, paddingVertical:6, borderRadius:16, backgroundColor:'#111827', borderWidth:1, borderColor:'#1F2937' },
  tabChipActive: { backgroundColor:'rgba(232,212,168,0.2)', borderColor:'rgba(232,212,168,0.35)' },
  tabChipText: { color:'#9CA3AF', fontSize:12 },
  tabChipTextActive: { color:'#E8D4A8', fontWeight:'600' },
  styleGrid: { flexDirection:'row', flexWrap:'wrap', justifyContent:'space-between', rowGap: 12 as any, marginTop: 12 },
  styleCard: { width:'31.5%', borderRadius:12, backgroundColor:'#0F172A', borderWidth:1, borderColor:'#1F2937', padding:8, alignItems:'center' },
  styleCardActive: { borderColor:'#F59E0B' },
  thumbWrap: { width:'100%', aspectRatio:1, borderRadius:8, overflow:'hidden', backgroundColor:'#1F2937', marginBottom:6 },
  styleThumbImg: { width:'100%', height:'100%' },
  badgeNew: { position:'absolute', top:6, left:6, backgroundColor:'#F59E0B', borderRadius:10, paddingHorizontal:6, paddingVertical:2, zIndex:1 },
  badgeNewText: { color:'#0B0B0B', fontSize:10, fontWeight:'800' },
  checkOverlay: { position:'absolute', right:6, bottom:6, width:18, height:18, borderRadius:9, backgroundColor:'#F59E0B', alignItems:'center', justifyContent:'center' },
  styleName: { color:'#E5E7EB', fontSize:12 },
  styleNameActive: { color:'#F59E0B', fontWeight:'700' },
  autoPolishRow: { flexDirection:'row', alignItems:'center' },
  referenceBox: { height:100, borderRadius:12, borderWidth:1, borderColor:'#374151', borderStyle:'dashed', alignItems:'center', justifyContent:'center', backgroundColor:'#0B0B0B', marginTop:6 },
  generateBtn: { height:42, borderRadius:20, alignItems:'center', justifyContent:'center', backgroundColor:'#F59E0B', marginTop:14 },
  generateBtnDisabled: { backgroundColor:'rgba(245,158,11,0.4)' },
  generateBtnText: { color:'#0B0B0B', fontWeight:'800' },
});


