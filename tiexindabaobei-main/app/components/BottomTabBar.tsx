import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { usePathname } from 'expo-router';

export default function BottomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const pathname = usePathname();
  // 创建智能体流程（及子页）隐藏底栏
  if (pathname?.includes('/agent/create')) return null;
  if (pathname?.includes('/agent/create-form')) return null;
  if (pathname?.includes('/agent/voice')) return null;
  if (pathname?.includes('/agent/bgm')) return null;

  return (
    <View style={styles.root}>
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const Icon = options.tabBarIcon as any;
          const isExplore = route.name === 'agent'; // 中间按钮指向 agent 页

          return (
            <Pressable key={route.key} onPress={onPress} style={styles.item} accessibilityRole="button">
              <View style={[styles.iconWrap, isExplore && isFocused && styles.iconWrapActive]}>
                {Icon ? (
                  <Icon color={isFocused ? '#FFFFFF' : '#FFFFFFB3'} size={24} focused={isFocused} />
                ) : null}
              </View>
              {!isExplore && (
                <Text style={[styles.label, isFocused && styles.labelActive]}>{String(label)}</Text>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 50,
    pointerEvents: 'box-none' as any,
  },
  bar: {
    width: '100%',
    height: 64,
    backgroundColor: 'rgba(31,41,55,0.75)',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 6,
  },
  item: { alignItems: 'center', justifyContent: 'center', gap: 4, flex: 1 },
  iconWrap: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  iconWrapActive: { backgroundColor: '#2A3444', borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', ...(Platform.OS === 'web' ? { boxShadow: '0 6px 20px rgba(0,0,0,0.35)' as any } : {}) },
  label: { color: '#FFFFFFB3', fontSize: 11, fontWeight: '600' },
  labelActive: { color: '#FFFFFF' },
});


