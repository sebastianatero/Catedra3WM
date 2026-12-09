import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import ProfesionalCard from '../components/ProfesionalCard';
import { colors, common } from '../theme';
import { RootStackParamList } from '../types';
import { especialidades, profesionales } from '../data';

type Props = NativeStackScreenProps<RootStackParamList, 'Profesionales'>;

const normalizar = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export default function ProfesionalesScreen({ navigation, route }: Props) {
  const [filtro, setFiltro] = useState<string | null>(route.params?.especialidadId ?? null);
  const [busqueda, setBusqueda] = useState('');

  const lista = useMemo(() => {
    const q = normalizar(busqueda);
    return profesionales.filter(
      (p) => (!filtro || p.especialidadId === filtro) && (!q || normalizar(p.nombre).includes(q))
    );
  }, [filtro, busqueda]);

  const chips = [{ id: null as string | null, nombre: 'Todas' }, ...especialidades];

  return (
    <View style={common.screen}>
      <View style={styles.top}>
        <TextInput
          style={styles.search}
          placeholder="Buscar profesional por nombre"
          placeholderTextColor={colors.muted}
          value={busqueda}
          onChangeText={setBusqueda}
          autoCorrect={false}
          clearButtonMode="while-editing"
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {chips.map((c) => {
            const activo = filtro === c.id;
            return (
              <Pressable
                key={c.id ?? 'todas'}
                onPress={() => setFiltro(c.id)}
                style={[styles.chip, activo && styles.chipActive]}
              >
                <Text style={[styles.chipText, activo && styles.chipTextActive]}>{c.nombre}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={lista}
        keyExtractor={(p) => p.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={styles.empty}>No se encontraron profesionales con esos criterios.</Text>
        }
        renderItem={({ item }) => (
          <ProfesionalCard
            profesional={item}
            onReservar={(p) => navigation.navigate('Reserva', { profesionalId: p.id })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  top: { backgroundColor: colors.card, paddingTop: 12, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  search: {
    marginHorizontal: 16, backgroundColor: colors.bg, borderRadius: 12, borderWidth: 1,
    borderColor: colors.border, paddingHorizontal: 14, paddingVertical: 10, fontSize: 15, color: colors.text,
  },
  chips: { paddingHorizontal: 16, paddingTop: 10, gap: 8 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1,
    borderColor: colors.border, backgroundColor: colors.card,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.text, fontWeight: '600', fontSize: 13 },
  chipTextActive: { color: '#fff' },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 40, fontSize: 15 },
});
