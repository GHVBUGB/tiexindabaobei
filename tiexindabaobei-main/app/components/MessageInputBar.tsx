import React from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';

type Props = {
  value: string;
  onChange: (t: string) => void;
  placeholder?: string;
  onPressEmoji?: () => void;
  onPressPlus?: () => void;
  bottomOffset?: number; // 允许外部按机型/底栏高度调整
};

export default function MessageInputBar({ value, onChange, placeholder = '发送消息给智能体', onPressEmoji, onPressPlus, bottomOffset }: Props) {
  return (
    <View style={[styles.wrap, bottomOffset !== undefined && { bottom: bottomOffset }]}>
      <View style={styles.bar}>
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor={'rgba(255,255,255,0.6)'}
          style={styles.input}
        />
        <Pressable onPress={onPressEmoji} style={styles.iconBtn}>
          <Text style={styles.emoji}>😊</Text>
        </Pressable>
        <Pressable onPress={onPressPlus} style={styles.iconBtn}>
          <Feather name="plus" size={18} color={'#fff'} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 72, // 高于自定义底栏
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    paddingLeft: 14,
    paddingRight: 10,
    height: 44,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
  iconBtn: { paddingHorizontal: 8, paddingVertical: 4 },
  emoji: { fontSize: 18 },
});


