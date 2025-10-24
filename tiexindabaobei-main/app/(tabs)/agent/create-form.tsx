import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, TextInput, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import DeviceFrame from '@/app/components/DeviceFrame';
import * as ImagePicker from 'expo-image-picker';

export default function AgentCreateForm() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ avatarUri?: string }>();
  const [avatarUri, setAvatarUri] = React.useState<string | null>((params?.avatarUri as string) ?? null);
  const [showAvatarSheet, setShowAvatarSheet] = React.useState(false);

  const StepHeader = () => (
    <View style={[styles.topBar, { paddingTop: Math.max(8, insets.top) }]}> 
      <Pressable style={styles.iconBtn} onPress={() => router.back()}><Feather name="arrow-left" size={18} color="#E5E7EB"/></Pressable>
      <Text style={styles.title}>创建智能体</Text>
      <View style={{ width: 36 }} />
    </View>
  );

  const SectionTitle = ({children}:{children: React.ReactNode}) => (
    <Text style={styles.sectionTitle}>{children}</Text>
  );

  const LabeledRow = ({label, children}:{label:string; children: React.ReactNode}) => (
    <View style={{ marginTop: 12 }}>
      <Text style={styles.label}>{label}</Text>
      <View style={{ marginTop: 6 }}>{children}</View>
    </View>
  );

  const Input = (props: React.ComponentProps<typeof TextInput>) => (
    <TextInput {...props} style={[styles.input, props.style]} placeholderTextColor="#6B7280" />
  );

  const TextArea = (props: React.ComponentProps<typeof TextInput>) => (
    <TextInput {...props} multiline numberOfLines={4} style={[styles.textarea, props.style]} placeholderTextColor="#6B7280" />
  );

  return (
    <DeviceFrame>
      <View style={styles.container}>
        <StepHeader />
        <ScrollView style={{ flex:1 }} contentContainerStyle={{ paddingHorizontal:16, paddingBottom: insets.bottom + 90 }}>
          {/* 形象 */}
          <SectionTitle>智能体形象</SectionTitle>
          <Pressable style={styles.avatarBox} onPress={() => setShowAvatarSheet(true)}>
            {avatarUri ? (
              <View style={{ width:'100%', height:'100%', borderRadius:14, overflow:'hidden' }}>
                <Image source={{ uri: avatarUri }} style={{ flex:1 }} resizeMode="cover" />
              </View>
            ) : (
              <>
                <Feather name="plus" size={20} color="#9CA3AF" />
                <Text style={{ color:'#9CA3AF', marginTop: 6 }}>点击设置头像、形象</Text>
              </>
            )}
          </Pressable>

          {/* 声音与背景音乐 */}
          <SectionTitle>智能体声音</SectionTitle>
          <View style={styles.rowBtn} onTouchEnd={() => router.push('/(tabs)/agent/voice')}> 
            <Text style={styles.rowBtnText}>智能体发音</Text>
            <Text style={styles.rowBtnMeta}>添加声音</Text>
            <Feather name="chevron-right" size={16} color="#6B7280" />
          </View>
          <View style={styles.rowBtn} onTouchEnd={() => router.push('/(tabs)/agent/bgm')}> 
            <Text style={styles.rowBtnText}>聊天背景音乐</Text>
            <Text style={styles.rowBtnMeta}>选择音乐</Text>
            <Feather name="chevron-right" size={16} color="#6B7280" />
          </View>

          {/* 基本信息 */}
          <SectionTitle>基本信息</SectionTitle>
          <LabeledRow label="智能体昵称">
            <Input placeholder="给你的智能体命名" />
          </LabeledRow>
          <LabeledRow label="性别（不可二次更改）">
            <View style={{ flexDirection:'row', gap:8 }}>
              {['男','女','其他'].map((t, idx) => (
                <Pressable key={t} style={[styles.chip, idx===0 && styles.chipActive]}><Text style={[styles.chipText, idx===0 && styles.chipTextActive]}>{t}</Text></Pressable>
              ))}
            </View>
          </LabeledRow>

          {/* 故事/人设 */}
          <SectionTitle>故事感情</SectionTitle>
          <TextArea placeholder="描述你智能体的故事线、世界观、情感基调等" />

          <SectionTitle>智能体人设设定</SectionTitle>
          <TextArea placeholder="详细描述智能体的人设信息，例如性格、经历、说话风格、禁忌等" />

          {/* 开场白与知识 */}
          <SectionTitle>开场白</SectionTitle>
          <TextArea placeholder="会作为 TA 的第一句话开启聊天" />

          <SectionTitle>知识</SectionTitle>
          <View style={styles.knowledgeBox}>
            <Text style={{ color:'#9CA3AF' }}>如知识文件、优质的资料正在对齐…</Text>
            <Pressable style={styles.addBtn}><Text style={styles.addBtnText}>＋</Text></Pressable>
          </View>
        </ScrollView>

        <View style={[styles.bottomBar, { paddingBottom: Math.max(12, insets.bottom + 8) }]}>
          <Pressable onPress={() => router.back()} style={styles.secondaryBtn}><Text style={styles.secondaryText}>预览</Text></Pressable>
          <Pressable onPress={() => { /* 提交创建 */ }} style={styles.primaryBtn}><Text style={styles.primaryText}>创建智能体</Text></Pressable>
        </View>

        {/* Avatar bottom sheet */}
        <Modal transparent visible={showAvatarSheet} animationType="fade" onRequestClose={()=>setShowAvatarSheet(false)}>
          <Pressable style={styles.sheetBackdrop} onPress={()=>setShowAvatarSheet(false)} />
          <View style={[styles.sheet, { paddingBottom: Math.max(12, insets.bottom + 8) }]}>
            <Pressable style={styles.sheetItem} onPress={()=>{ setShowAvatarSheet(false); router.push('/(tabs)/agent/create-avatar'); }}>
              <Text style={styles.sheetItemText}>Ai 生成形象</Text>
            </Pressable>
            <Pressable
              style={styles.sheetItem}
              onPress={async ()=>{
                const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
                if (perm.status !== 'granted') { setShowAvatarSheet(false); return; }
                const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.9 });
                if (!result.canceled) {
                  setAvatarUri(result.assets[0].uri);
                }
                setShowAvatarSheet(false);
              }}
            >
              <Text style={styles.sheetItemText}>从相册选取</Text>
            </Pressable>
            <Pressable style={[styles.sheetItem, { marginTop: 8 }]} onPress={()=>setShowAvatarSheet(false)}>
              <Text style={[styles.sheetItemText, { color:'#9CA3AF' }]}>取消</Text>
            </Pressable>
          </View>
        </Modal>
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
  label: { color:'#9CA3AF', fontSize:12 },
  input: { backgroundColor:'#0F172A', borderWidth:1, borderColor:'#1F2937', color:'#fff', borderRadius:12, paddingHorizontal:12, paddingVertical:10 },
  textarea: { backgroundColor:'#0F172A', borderWidth:1, borderColor:'#1F2937', color:'#fff', borderRadius:12, paddingHorizontal:12, paddingVertical:10, textAlignVertical:'top' },
  avatarBox: { height:140, borderRadius:14, borderWidth:1, borderColor:'#374151', borderStyle:'dashed', alignItems:'center', justifyContent:'center', backgroundColor:'#0B0B0B' },
  rowBtn: { height:44, borderRadius:12, backgroundColor:'#0F172A', borderWidth:1, borderColor:'#1F2937', flexDirection:'row', alignItems:'center', paddingHorizontal:12, marginBottom:8 },
  rowBtnText: { color:'#E5E7EB', fontSize:14, flex:1 },
  rowBtnMeta: { color:'#9CA3AF', fontSize:12, marginRight:6 },
  chip: { paddingHorizontal:14, paddingVertical:8, borderRadius:16, backgroundColor:'#111827', borderWidth:1, borderColor:'#1F2937' },
  chipActive: { backgroundColor:'rgba(232,212,168,0.2)', borderColor:'rgba(232,212,168,0.35)' },
  chipText: { color:'#9CA3AF' },
  chipTextActive: { color:'#E8D4A8', fontWeight:'600' },
  knowledgeBox: { backgroundColor:'#0F172A', borderWidth:1, borderColor:'#1F2937', borderRadius:12, padding:12, flexDirection:'row', alignItems:'center', justifyContent:'space-between' },
  addBtn: { width:28, height:28, borderRadius:14, backgroundColor:'rgba(255,255,255,0.12)', alignItems:'center', justifyContent:'center' },
  addBtnText: { color:'#fff', fontSize:18, lineHeight:18 },
  sheetBackdrop: { position:'absolute', top:0, bottom:0, left:0, right:0, backgroundColor:'rgba(0,0,0,0.45)' },
  sheet: { position:'absolute', left:0, right:0, bottom:0, backgroundColor:'#111', borderTopLeftRadius:16, borderTopRightRadius:16, paddingTop:12, paddingHorizontal:16 },
  sheetItem: { backgroundColor:'#1F2937', borderRadius:12, paddingVertical:14, alignItems:'center', marginTop:8 },
  sheetItemText: { color:'#E5E7EB', fontWeight:'600' },

  bottomBar: { position:'absolute', left:0, right:0, bottom:0, flexDirection:'row', gap:12, paddingHorizontal:16 },
  secondaryBtn: { flex:1, height:40, borderRadius:20, backgroundColor:'rgba(255,255,255,0.08)', alignItems:'center', justifyContent:'center' },
  secondaryText: { color:'#E5E7EB', fontWeight:'700' },
  primaryBtn: { flex:1, height:40, borderRadius:20, backgroundColor:'#F59E0B', alignItems:'center', justifyContent:'center' },
  primaryText: { color:'#0B0B0B', fontWeight:'800' },
});


