import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import Logo from '../components/Logo';
import { colors, common } from '../theme';
import { RootStackParamList } from '../types';
import { especialidades, getEspecialidad, getProfesional } from '../data';
import { useCitas } from '../context/CitasContext';
import { formatearFecha } from '../utils/fechas';

type Props = NativeStackScreenProps<RootStackParamList, 'Inicio'>;

export default function HomeScreen({ navigation }: Props) {
  const { proxima, citas } = useCitas();
  const prof = proxima ? getProfesional(proxima.profesionalId) : undefined;
  const esp = prof ? getEspecialidad(prof.especialidadId) : undefined;

  return (
    <SafeAreaView style={common.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Logo size={56} />
          <View style={{ flex: 1 }}>
            <Text style={styles.brand}>Centro Médico Costa Norte</Text>
            <Text style={styles.tagline}>Tu salud, más cerca</Text>
          </View>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>¡Bienvenido/a!</Text>
          <Text style={styles.welcomeText}>
            Reserva tu hora médica en pocos pasos, sin llamadas ni filas.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Tu próxima hora</Text>
        {proxima && prof ? (
          <Pressable style={[common.card, styles.next]} onPress={() => navigation.navigate('MisHoras')}>
            <Text style={styles.nextDate}>
              {formatearFecha(proxima.fecha)} · {proxima.hora} hrs
            </Text>
            <Text style={styles.nextProf}>{prof.nombre}</Text>
            <Text style={styles.nextEsp}>
              {esp?.icono} {esp?.nombre}
            </Text>
          </Pressable>
        ) : (
          <View style={[common.card, styles.empty]}>
            <Text style={styles.emptyText}>No tienes horas agendadas por el momento.</Text>
          </View>
        )}

        <View style={styles.actions}>
          <Pressable style={[common.primaryButton, { flex: 1 }]} onPress={() => navigation.navigate('Profesionales')}>
            <Text style={common.primaryButtonText}>Reservar hora</Text>
          </Pressable>
          <Pressable style={[common.outlineButton, { flex: 1 }]} onPress={() => navigation.navigate('MisHoras')}>
            <Text style={common.outlineButtonText}>Mis horas ({citas.length})</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Especialidades médicas</Text>
        <View style={styles.grid}>
          {especialidades.map((e) => (
            <Pressable
              key={e.id}
              style={({ pressed }) => [common.card, styles.espCard, pressed && { opacity: 0.8 }]}
              onPress={() => navigation.navigate('Profesionales', { especialidadId: e.id })}
            >
              <Text style={styles.espIcon}>{e.icono}</Text>
              <Text style={styles.espName}>{e.nombre}</Text>
              <Text style={styles.espDesc}>{e.descripcion}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 18, paddingBottom: 40 },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.primary,
    padding: 18, borderRadius: 20,
  },
  brand: { color: '#fff', fontSize: 20, fontWeight: '800' },
  tagline: { color: '#CDEBE9', fontSize: 13, marginTop: 2 },
  welcome: { marginTop: 18 },
  welcomeTitle: { fontSize: 24, fontWeight: '800', color: colors.text },
  welcomeText: { fontSize: 15, color: colors.muted, marginTop: 4, lineHeight: 21 },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: colors.text, marginTop: 22, marginBottom: 10 },
  next: { borderLeftWidth: 5, borderLeftColor: colors.accent, gap: 3 },
  nextDate: { color: colors.primaryDark, fontWeight: '800', fontSize: 15, textTransform: 'capitalize' },
  nextProf: { color: colors.text, fontSize: 16, fontWeight: '700' },
  nextEsp: { color: colors.muted, fontSize: 13 },
  empty: { alignItems: 'center' },
  emptyText: { color: colors.muted, fontSize: 14 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  espCard: { width: '47.8%', gap: 4 },
  espIcon: { fontSize: 28 },
  espName: { fontSize: 15, fontWeight: '800', color: colors.text },
  espDesc: { fontSize: 12, color: colors.muted, lineHeight: 16 },
});
