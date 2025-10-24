import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Feather, Ionicons } from '@expo/vector-icons';
import DeviceFrame from '@/app/components/DeviceFrame';
import MessageInputBar from '@/app/components/MessageInputBar';

export default function HomeScreen() {
  const [text, setText] = React.useState('');
  const insets = useSafeAreaInsets();
  const NAV_HEIGHT = 64;
  const INPUT_HEIGHT = 44;
  const verticalGap = 12;
  const bottomSafeGap = insets.bottom + NAV_HEIGHT + INPUT_HEIGHT + verticalGap * 2; // 内容最低可见位置
  const inputBottom = insets.bottom + NAV_HEIGHT + verticalGap; // 输入条距离底部
  const headerTop = Math.max(16, insets.top + 8);
  const shiftDown = 12; // 需求：整体向下 12px
  return (
    <DeviceFrame>
    <View style={styles.container}>
      <View style={styles.backgroundContainer}>
        <Image
          source={require('../../assets/design/897b0dd26c1fc258c7e446980f9094756bbfc381.png')}
          style={styles.backgroundImage}
          contentFit="cover"
        />
        <View style={styles.gradient} />
      </View>

      {/* 左上：用户信息 */}
      <View style={[styles.headerLeft, { top: headerTop }]}>
        <View style={styles.userRow}>
          <View style={styles.avatar}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' }}
              style={{ width: '100%', height: '100%' }}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>张元英</Text>
            <Text style={styles.userSub}>117.57万 连接者</Text>
            <Text style={styles.userMeta}>AI生成度：0%</Text>
          </View>
          <Pressable style={styles.followBtn}>
            <Text style={styles.followText}>关注</Text>
          </Pressable>
        </View>
        <View style={styles.progressPill}>
          <Text style={styles.progressText}>故事进度：0</Text>
        </View>
      </View>

      {/* 右上：图标 */}
      <View style={[styles.headerRight, { top: headerTop }]}>
        <Pressable style={styles.iconBtn}><Feather name="search" size={18} color="#fff" /></Pressable>
        <Pressable style={styles.iconBtn}><Feather name="menu" size={18} color="#fff" /></Pressable>
      </View>

      {/* 底部：卡片 */}
      <View style={[styles.cards, { bottom: bottomSafeGap + 60 - shiftDown /* 向下移动 12px */ }] }>
        <View style={styles.descCard}>
          <Text style={styles.descText}>简介</Text>
          <Text style={styles.descText}>在他八岁的时候，人们大量捕捉野人，母亲被抓走，他对人类深恨至极。</Text>
          <Text style={styles.descText}>此后他常在水面引诱人类，将其拖入海里……</Text>
        </View>
        <View style={styles.dialogCard}>
          <Text style={styles.dialogTitle}>《慢慢浮出水面》</Text>
          <Text style={styles.dialogText}>那个你好，我的尾巴好像受伤了你可以帮帮我吗？求求你</Text>
          <Text style={styles.dialogSub}>《慢装自己受伤》</Text>
        </View>
      </View>

      {/* 右侧：互动按钮 */}
      <View style={[styles.actions, { bottom: bottomSafeGap + 40 - shiftDown }]}>
        <Pressable style={styles.action}>
          <View style={styles.actionIcon}><Feather name="heart" size={20} color="#fff" /></View>
          <Text style={styles.actionText}>7万</Text>
        </Pressable>
        <Pressable style={styles.action}>
          <View style={styles.actionIcon}><Feather name="message-circle" size={20} color="#fff" /></View>
          <Text style={styles.actionText}>7241</Text>
        </Pressable>
        <Pressable style={styles.action}>
          <View style={styles.actionIcon}><Feather name="share-2" size={20} color="#fff" /></View>
          <Text style={styles.actionText}>分享</Text>
        </Pressable>
        <Pressable style={styles.action}>
          <View style={styles.actionIcon}><Ionicons name="musical-notes" size={20} color="#fff" /></View>
        </Pressable>
      </View>

      {/* 发送消息输入条 */}
      <MessageInputBar value={text} onChange={setText} bottomOffset={inputBottom} />
    </View>
    </DeviceFrame>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  backgroundContainer: { position: 'absolute', inset: 0 as any },
  backgroundImage: { width: '100%', height: '100%' },
  gradient: { position: 'absolute', inset: 0 as any, backgroundColor: 'rgba(0,0,0,0.35)' },

  headerLeft: { position: 'absolute', left: 12, zIndex: 20 },
  userRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  avatar: { width: 40, height: 40, borderRadius: 20, overflow: 'hidden', borderWidth: 2, borderColor: '#fff', marginRight: 8 },
  userName: { color: '#fff', fontSize: 14, fontWeight: '600' },
  userSub: { color: 'rgba(255,255,255,0.85)', fontSize: 12 },
  userMeta: { color: 'rgba(255,255,255,0.7)', fontSize: 11, marginTop: 2 },
  followBtn: { backgroundColor: '#EC4899', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginLeft: 6 },
  followText: { color: '#fff', fontSize: 12, fontWeight: '500' },
  progressPill: { alignSelf: 'flex-start', backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  progressText: { color: 'rgba(255,255,255,0.9)', fontSize: 12 },

  headerRight: { position: 'absolute', right: 12, flexDirection: 'row', gap: 10, zIndex: 20 },
  iconBtn: { backgroundColor: 'rgba(0,0,0,0.35)', padding: 10, borderRadius: 20 },

  // 卡片相对底部安全距离进行避让
  cards: { position: 'absolute', left: 12, right: 72, gap: 12, zIndex: 10 },
  descCard: { backgroundColor: 'rgba(55,65,81,0.9)', borderRadius: 12, padding: 12 },
  descText: { color: '#F3F4F6', fontSize: 14, lineHeight: 20 },
  dialogCard: { backgroundColor: 'rgba(255,255,255,0.92)', borderRadius: 12, padding: 12 },
  dialogTitle: { color: '#6B7280', marginBottom: 4 },
  dialogText: { color: '#1F2937', fontSize: 14, lineHeight: 20 },
  dialogSub: { color: '#6B7280', fontSize: 12, marginTop: 4 },

  // 右侧互动按钮整体使用动态 bottom，保证完全可见
  actions: { position: 'absolute', right: 12, alignItems: 'center', gap: 18, zIndex: 20 },
  action: { alignItems: 'center' },
  actionIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.15)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  actionText: { color: '#fff', fontSize: 10 },
});


