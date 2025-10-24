import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput } from 'react-native';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';

export default function AssistantChatPage() {
  const [message, setMessage] = useState('');
  return (
    <View style={styles.container}>
      <Image source={require('../assets/design/adc4f9ca669903fa7b82d734205c5de738358385.png')} style={styles.bg} contentFit="cover" />
      <View style={styles.overlay} />

      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerBtn}><Feather name="arrow-left" size={18} color="#fff" /></Pressable>
        <View style={{ flexDirection:'row', alignItems:'center', gap:8 }}>
          <View style={styles.avatar}><Image source={{ uri:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' }} style={{ width:'100%', height:'100%' }} /></View>
          <View>
            <Text style={{ color:'#fff', fontWeight:'600' }}>谷鸿基</Text>
            <Text style={{ color:'rgba(232,212,168,0.8)', fontSize:12 }}>0 连接者</Text>
          </View>
        </View>
        <View style={{ flexDirection:'row', gap:8 }}>
          <Pressable style={styles.headerBtn}><Feather name="share-2" size={16} color="#fff" /></Pressable>
          <Pressable style={styles.headerBtn}><Feather name="menu" size={16} color="#fff" /></Pressable>
        </View>
      </View>

      <View style={styles.centerNote}><Text style={{ color:'#E8D4A8' }}>内容由AI生成，使用前请遵守平台社区公约</Text></View>

      <ScrollView style={styles.chat}>
        <View style={styles.bubble}><Text style={styles.bubbleText}>简介 你从未想到自己会遇见这样一个人——他叫谷鸿基…</Text></View>
        <Pressable style={styles.audio}><Feather name="play" size={12} color="#E8D4A8" /><Text style={{ color:'#fff' }}>6"</Text></Pressable>
      </ScrollView>

      <View style={styles.inputWrap}>
        <Pressable style={styles.inputBtn}><Feather name="mic" size={18} color="#fff" /></Pressable>
        <TextInput value={message} onChangeText={setMessage} placeholder="发送消息给谷鸿基" placeholderTextColor="rgba(255,255,255,0.4)" style={styles.input} />
        <Pressable style={styles.inputBtn}><Feather name="map-pin" size={18} color="#fff" /></Pressable>
        <Pressable style={styles.send}><Feather name="send" size={14} color="#E8D4A8" /></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#000' },
  bg: { position:'absolute', width:'100%', height:'100%' },
  overlay: { position:'absolute', inset:0 as any, backgroundColor:'rgba(0,0,0,0.35)' },
  header: { position:'absolute', top:56, left:12, right:12, flexDirection:'row', justifyContent:'space-between', alignItems:'center', zIndex:20 },
  headerBtn: { width:40, height:40, borderRadius:20, backgroundColor:'rgba(0,0,0,0.4)', alignItems:'center', justifyContent:'center' },
  avatar: { width:40, height:40, borderRadius:20, overflow:'hidden', borderWidth:2, borderColor:'rgba(232,212,168,0.3)' },
  centerNote: { position:'absolute', top:'50%', left:24, right:24, alignItems:'center' },
  chat: { position:'absolute', bottom:200, left:16, right:16, maxHeight:380 },
  bubble: { backgroundColor:'rgba(0,0,0,0.6)', padding:16, borderRadius:16, maxWidth:'85%' },
  bubbleText: { color:'rgba(255,255,255,0.9)' },
  audio: { marginTop:8, alignSelf:'flex-start', flexDirection:'row', alignItems:'center', gap:8, backgroundColor:'rgba(0,0,0,0.6)', paddingHorizontal:12, paddingVertical:8, borderRadius:20 },
  inputWrap: { position:'absolute', bottom:100, left:16, right:16, flexDirection:'row', alignItems:'center', backgroundColor:'rgba(107,93,79,0.8)', borderRadius:24, paddingHorizontal:12, paddingVertical:10, gap:10, borderWidth:1, borderColor:'rgba(232,212,168,0.1)' },
  inputBtn: { padding:4 },
  input: { flex:1, color:'#fff', fontSize:14 },
  send: { width:32, height:32, borderRadius:16, backgroundColor:'rgba(232,212,168,0.2)', alignItems:'center', justifyContent:'center' },
});


