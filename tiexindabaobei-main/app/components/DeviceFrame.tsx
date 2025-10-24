import React from 'react';
import { Platform, View, StyleSheet, useWindowDimensions } from 'react-native';

type Props = { children: React.ReactNode };

export default function DeviceFrame({ children }: Props) {
  if (Platform.OS !== 'web') return <View style={{ flex: 1 }}>{children}</View>;

  const { width: vw, height: vh } = useWindowDimensions();
  const margin = 24;
  // iPhone 14 Pro 逻辑分辨率 393 x 852
  const ratio = 852 / 393;
  const maxW = Math.max(360, vw - margin * 2);
  const maxH = Math.max(640, vh - margin * 2);
  const frameW = Math.min(maxW, maxH / ratio);
  const frameH = frameW * ratio;

  return (
    <View style={styles.webRoot}>
      <View style={[styles.frame, { width: frameW, height: frameH }]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  webRoot: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // iPhone 14 逻辑分辨率：390x844，约 19.5:9
  frame: {
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#000',
    boxShadow: '0 10px 30px rgba(0,0,0,0.35)' as any,
  },
});


