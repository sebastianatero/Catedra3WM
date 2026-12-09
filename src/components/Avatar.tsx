import React, { useState } from 'react';
import { Image, Text, View } from 'react-native';
import { colors } from '../theme';

interface Props {
  uri: string;
  nombre: string;
  size?: number;
}

export default function Avatar({ uri, nombre, size = 72 }: Props) {
  const [error, setError] = useState(false);
  const iniciales = nombre
    .replace(/^(Dr\.|Dra\.)\s*/i, '')
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('');

  if (error) {
    return (
      <View
        style={{
          width: size, height: size, borderRadius: size / 2,
          backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center',
        }}
      >
        <Text style={{ color: colors.primary, fontWeight: '800', fontSize: size / 3 }}>{iniciales}</Text>
      </View>
    );
  }
  return (
    <Image
      source={{ uri }}
      onError={() => setError(true)}
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.primarySoft }}
    />
  );
}
