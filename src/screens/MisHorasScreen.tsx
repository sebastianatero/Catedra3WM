import React from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, common } from '../theme';
import { Cita, RootStackParamList } from '../types';
import { getEspecialidad, getProfesional } from '../data';
import { useCitas } from '../context/CitasContext';
import { formatearCLP, formatearFecha } from '../utils/fechas';

type Props = NativeStackScreenProps<RootStackParamList, 'MisHoras'>;

export default function MisHorasScreen({ navigation }: Props) {
  const { citas, cancelar } = useCitas();

  const confirmarCancelacion = (c: Cita, nombreProf: string) =>
    Alert.alert(
      'Cancelar hora médica',
      `¿Deseas cancelar tu hora con ${nombreProf} el ${formatearFecha(c.fecha)} a las ${c.hora} hrs?`,
      [
        { text: 'Mantener hora', style: 'cancel' },
        { text: 'Cancelar hora', style: 'destructive', onPress: () => cancelar(c.id) },
      ]
    );

  return (
    <View style={common.screen}>
      <FlatList
        data={citas}
        keyExtractor={(c) => c.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 40, flexGrow: 1 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📅</Text>
            <Text style={styles.emptyTitle}>No tienes horas agendadas</Text>
            <Text style={styles.emptyText}>Reserva una hora con alguno de nuestros profesionales.</Text>
            <Pressable style={[common.primaryButton, { marginTop: 16 }]} onPress={() => navigation.navigate('Profesionales')}>
              <Text style={common.primaryButtonText}>Buscar profesionales</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item: c }) => {
          const p = getProfesional(c.profesionalId);
          const esp = p ? getEspecialidad(p.especialidadId) : undefined;
          const nombreProf = p?.nombre ?? 'Profesional';
          return (
            <View style={[common.card, styles.card]}>
              <Text style={styles.date}>{formatearFecha(c.fecha)} · {c.hora} hrs</Text>
              <Text style={styles.prof}>{nombreProf}</Text>
              <Text style={styles.esp}>{esp?.icono} {esp?.nombre}</Text>
              <View style={styles.divider} />
              <Text style={styles.detail}>Paciente: {c.paciente}</Text>
              <Text style={styles.detail}>RUT: {c.rut}</Text>
              {!!c.motivo && <Text style={styles.detail}>Motivo: {c.motivo}</Text>}
              {p && <Text style={styles.detail}>Valor consulta: {formatearCLP(p.valorConsulta)}</Text>}
              <Pressable style={styles.cancel} onPress={() => confirmarCancelacion(c, nombreProf)}>
                <Text style={styles.cancelText}>Cancelar hora</Text>
              </Pressable>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 14, gap: 3 },
  date: { fontSize: 15, fontWeight: '800', color: colors.primaryDark, textTransform: 'capitalize' },
  prof: { fontSize: 17, fontWeight: '800', color: colors.text, marginTop: 2 },
  esp: { fontSize: 13, color: colors.muted },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 8 },
  detail: { fontSize: 14, color: colors.text, lineHeight: 20 },
  cancel: {
    marginTop: 12, backgroundColor: colors.dangerSoft, borderRadius: 12,
    paddingVertical: 11, alignItems: 'center',
  },
  cancelText: { color: colors.danger, fontWeight: '800', fontSize: 14 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 8 },
  emptyText: { color: colors.muted, textAlign: 'center', marginTop: 6 },
});
