import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import DeviceFrame from '@/app/components/DeviceFrame';

export default function CreateAvatarImageGateway() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  async function handleUpload() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (perm.status !== 'granted') return;
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.9 });
    if (!result.canceled) {
      const uri = result.assets[0].uri;
      router.push({ pathname: '/(tabs)/agent/create-form', params: { avatarUri: uri } });
    }
  }

  return (
    <DeviceFrame>
      <View style={styles.container}>
        <View style={[styles.header, { paddingTop: Math.max(8, insets.top) }]}>
          <Pressable style={styles.iconBtn} onPress={() => router.back()}>
            <Feather name="arrow-left" size={18} color="#E5E7EB"/>
          </Pressable>
          <Text style={styles.title}>创建智能体形象</Text>
          <View style={{ width: 36 }} />
        </View>

        <View style={styles.content}>
          <Text style={styles.tip}>选择一种方式创建你的智能体头像</Text>

          <Pressable style={styles.actionCard} onPress={handleUpload}>
            <View style={styles.actionIcon}><Feather name="image" size={20} color="#0B0B0B" /></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionTitle}>上传图像</Text>
              <Text style={styles.actionSub}>从相册选择一张照片作为头像</Text>
            </View>
            <Feather name="chevron-right" size={18} color="#6B7280" />
          </Pressable>

          <Pressable style={styles.actionCard} onPress={() => router.push('/(tabs)/agent/create-avatar')}>
            <View style={[styles.actionIcon, { backgroundColor:'#FFE082' }]}><Feather name="help-circle" size={20} color="#0B0B0B" /></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.actionTitle}>AI 生成</Text>
              <Text style={styles.actionSub}>选择画风、描述与参考图自动生图</Text>
            </View>
            <Feather name="chevron-right" size={18} color="#6B7280" />
          </Pressable>
        </View>
      </View>
    </DeviceFrame>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#000' },
  header: { flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingHorizontal:16, paddingBottom:8 },
  iconBtn: { width:36, height:36, borderRadius:18, alignItems:'center', justifyContent:'center', backgroundColor:'rgba(255,255,255,0.06)' },
  title: { color:'#fff', fontSize:16, fontWeight:'700' },
  content: { paddingHorizontal:16, paddingTop:12 },
  tip: { color:'#9CA3AF', marginBottom:12 },
  actionCard: { flexDirection:'row', alignItems:'center', gap:12, padding:14, borderRadius:14, backgroundColor:'#0F172A', borderWidth:1, borderColor:'#1F2937', marginBottom:12 },
  actionIcon: { width:44, height:44, borderRadius:12, alignItems:'center', justifyContent:'center', backgroundColor:'#F3E7CF' },
  actionTitle: { color:'#E5E7EB', fontSize:16, fontWeight:'700' },
  actionSub: { color:'#9CA3AF', fontSize:12, marginTop:2 },
});


