import React from 'react';
import { View } from 'react-native';

export default function Logo({ size = 48, color = '#fff', bg = 'rgba(255,255,255,0.18)' }) {
  const bar = size * 0.14;
  const len = size * 0.52;
  return (
    <View
      style={{
        width: size, height: size, borderRadius: size / 2,
        backgroundColor: bg, alignItems: 'center', justifyContent: 'center',
      }}
    >
      <View style={{ position: 'absolute', width: len, height: bar, backgroundColor: color, borderRadius: bar }} />
      <View style={{ position: 'absolute', width: bar, height: len, backgroundColor: color, borderRadius: bar }} />
    </View>
  );
}
