import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import MessageInputBar from '@/app/components/MessageInputBar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DeviceFrame from '@/app/components/DeviceFrame';

export default function AgentChat() {
  const [text, setText] = React.useState('');
  const insets = useSafeAreaInsets();
  const NAV_HEIGHT = 64;
  const inputBottom = insets.bottom + NAV_HEIGHT + 12;

  return (
    <DeviceFrame>
      <View style={styles.container}>
      {/* 顶栏（左头像/标题/右侧动作） */}
      <View style={[styles.header, { paddingTop: Math.max(8, insets.top) }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={styles.avatar} />
          <View>
            <Text style={styles.name}>SWOT分析师</Text>
            <Text style={styles.sub}>共 1 条对话</Text>
          </View>
        </View>
        <Pressable style={styles.headerBtn}><Feather name="more-horizontal" size={18} color="#fff" /></Pressable>
      </View>

      {/* 示例气泡 */}
      <View style={styles.cardWrap}>
        <View style={styles.descCard}><Text style={styles.descText}>简介 在他八岁的时候差点人们大量捕捉野人，自己的母亲被抓走……</Text></View>
        <View style={styles.dialogCard}>
          <Text style={styles.dialogText}>《慢慢浮出水面》那个你好，我的尾巴好像受伤了你可以帮帮我吗？求求你</Text>
          <Text style={styles.dialogSub}>《慢装自己受伤》</Text>
        </View>
      </View>

      <MessageInputBar value={text} onChange={setText} bottomOffset={inputBottom} />
      </View>
    </DeviceFrame>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { paddingHorizontal: 16, paddingBottom: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#333' },
  name: { color: '#fff', fontWeight: '700' },
  sub: { color: '#9CA3AF', fontSize: 12 },
  headerBtn: { padding: 8, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 12 },
  cardWrap: { position: 'absolute', left: 16, right: 80, bottom: 170, gap: 12 },
  descCard: { backgroundColor: 'rgba(55,65,81,0.9)', borderRadius: 12, padding: 12 },
  descText: { color: '#F3F4F6', lineHeight: 20 },
  dialogCard: { backgroundColor: 'rgba(255,255,255,0.92)', borderRadius: 12, padding: 12 },
  dialogText: { color: '#1F2937', lineHeight: 20 },
  dialogSub: { color: '#6B7280', fontSize: 12, marginTop: 4 },
});


