import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Avatar from './Avatar';
import { colors, common } from '../theme';
import { Profesional } from '../types';
import { getEspecialidad } from '../data';
import { formatearCLP } from '../utils/fechas';

interface Props {
  profesional: Profesional;
  onReservar: (p: Profesional) => void;
}

export default function ProfesionalCard({ profesional: p, onReservar }: Props) {
  const esp = getEspecialidad(p.especialidadId);
  return (
    <View style={[common.card, styles.card]}>
      <View style={styles.row}>
        <Avatar uri={p.foto} nombre={p.nombre} />
        <View style={styles.info}>
          <Text style={styles.nombre}>{p.nombre}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {esp?.icono} {esp?.nombre}
            </Text>
          </View>
          <Text style={styles.precio}>Consulta: {formatearCLP(p.valorConsulta)}</Text>
        </View>
      </View>
      <Text style={styles.desc}>{p.descripcion}</Text>
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [common.primaryButton, pressed && { opacity: 0.85 }]}
        onPress={() => onReservar(p)}
      >
        <Text style={common.primaryButtonText}>Reservar hora</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 14, gap: 12 },
  row: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  info: { flex: 1, gap: 5 },
  nombre: { fontSize: 16, fontWeight: '800', color: colors.text },
  badge: {
    alignSelf: 'flex-start', backgroundColor: colors.primarySoft,
    paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20,
  },
  badgeText: { color: colors.primaryDark, fontSize: 12, fontWeight: '700' },
  precio: { color: colors.muted, fontSize: 13, fontWeight: '600' },
  desc: { color: colors.text, fontSize: 14, lineHeight: 20 },
});
