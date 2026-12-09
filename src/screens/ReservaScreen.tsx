import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Avatar from '../components/Avatar';
import { colors, common } from '../theme';
import { Cita, RootStackParamList } from '../types';
import { getEspecialidad, getProfesional } from '../data';
import { useCitas } from '../context/CitasContext';
import { diaCorto, esPasada, formatearCLP, formatearFecha, proximosDias } from '../utils/fechas';
import { DatosReserva, validarReserva } from '../utils/validacion';

type Props = NativeStackScreenProps<RootStackParamList, 'Reserva'>;

export default function ReservaScreen({ route, navigation }: Props) {
  const prof = getProfesional(route.params.profesionalId);
  const { estaOcupado, reservar } = useCitas();

  const [fecha, setFecha] = useState<string | null>(null);
  const [hora, setHora] = useState<string | null>(null);
  const [nombre, setNombre] = useState('');
  const [rut, setRut] = useState('');
  const [motivo, setMotivo] = useState('');
  const [intentado, setIntentado] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState<string | null>(null);
  const [confirmada, setConfirmada] = useState<Cita | null>(null);

  const dias = useMemo(() => (prof ? proximosDias(prof.diasAtencion) : []), [prof]);

  if (!prof) {
    return (
      <View style={[common.screen, styles.center]}>
        <Text>Profesional no encontrado.</Text>
      </View>
    );
  }

  const esp = getEspecialidad(prof.especialidadId);

  const horariosDe = (f: string) =>
    prof.horarios
      .filter((h) => !esPasada(f, h))
      .map((h) => ({ hora: h, ocupado: estaOcupado(prof.id, f, h) }));
  const libresDe = (f: string) => horariosDe(f).filter((h) => !h.ocupado).length;

  const datos: DatosReserva = { fecha, hora, nombre, rut, motivo };
  const errores = validarReserva(datos);
  const mostrar = (campo: keyof DatosReserva) => (intentado ? errores[campo] : undefined);

  const onConfirmar = () => {
    setIntentado(true);
    setErrorEnvio(null);
    if (Object.keys(errores).length > 0 || !fecha || !hora) return;
    const cita = reservar({
      profesionalId: prof.id,
      fecha,
      hora,
      paciente: nombre.trim().replace(/\s+/g, ' '),
      rut,
      motivo: motivo.trim(),
    });
    if (!cita) {
      setHora(null);
      setErrorEnvio('Ese horario acaba de ser reservado. Elige otro horario disponible.');
      return;
    }
    setConfirmada(cita);
  };

  if (confirmada) {
    return (
      <View style={[common.screen, styles.center, { padding: 20 }]}>
        <View style={[common.card, styles.confirm]}>
          <Text style={styles.check}>✅</Text>
          <Text style={styles.confirmTitle}>¡Reserva confirmada!</Text>
          <Text style={styles.confirmText}>Tu hora médica quedó agendada:</Text>
          <Text style={styles.confirmProf}>{prof.nombre}</Text>
          <Text style={styles.confirmEsp}>{esp?.nombre}</Text>
          <Text style={styles.confirmDate}>
            {formatearFecha(confirmada.fecha)} · {confirmada.hora} hrs
          </Text>
          <Text style={styles.confirmText}>Paciente: {confirmada.paciente}</Text>
          <Pressable style={[common.primaryButton, { alignSelf: 'stretch', marginTop: 8 }]} onPress={() => navigation.replace('MisHoras')}>
            <Text style={common.primaryButtonText}>Ver mis horas</Text>
          </Pressable>
          <Pressable style={[common.outlineButton, { alignSelf: 'stretch' }]} onPress={() => navigation.popToTop()}>
            <Text style={common.outlineButtonText}>Volver al inicio</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={common.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={[common.card, styles.profRow]}>
          <Avatar uri={prof.foto} nombre={prof.nombre} size={60} />
          <View style={{ flex: 1 }}>
            <Text style={styles.profName}>{prof.nombre}</Text>
            <Text style={styles.profEsp}>{esp?.icono} {esp?.nombre}</Text>
            <Text style={styles.profPrice}>Consulta: {formatearCLP(prof.valorConsulta)}</Text>
          </View>
        </View>

        <Text style={styles.label}>Fecha de atención *</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {dias.map((f) => {
            const d = diaCorto(f);
            const libres = libresDe(f);
            const activo = fecha === f;
            return (
              <Pressable
                key={f}
                disabled={libres === 0}
                onPress={() => { setFecha(f); setHora(null); }}
                style={[styles.dateChip, activo && styles.chipActive, libres === 0 && styles.chipDisabled]}
              >
                <Text style={[styles.dateDay, activo && styles.textActive]}>{d.dia}</Text>
                <Text style={[styles.dateNum, activo && styles.textActive]}>{d.numero}</Text>
                <Text style={[styles.dateMes, activo && styles.textActive]}>{d.mes}</Text>
                <Text style={[styles.dateFree, activo && styles.textActive]}>
                  {libres === 0 ? 'Sin horas' : `${libres} libres`}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
        {mostrar('fecha') && <Text style={styles.error}>{errores.fecha}</Text>}

        <Text style={styles.label}>Horario disponible *</Text>
        {fecha ? (
          <View style={styles.timeGrid}>
            {horariosDe(fecha).map((h) => {
              const activo = hora === h.hora;
              return (
                <Pressable
                  key={h.hora}
                  disabled={h.ocupado}
                  onPress={() => setHora(h.hora)}
                  style={[styles.timeChip, activo && styles.chipActive, h.ocupado && styles.chipDisabled]}
                >
                  <Text
                    style={[
                      styles.timeText, activo && styles.textActive,
                      h.ocupado && { textDecorationLine: 'line-through', color: colors.muted },
                    ]}
                  >
                    {h.hora}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : (
          <Text style={styles.hint}>Primero selecciona una fecha.</Text>
        )}
        {mostrar('hora') && <Text style={styles.error}>{errores.hora}</Text>}

        <Text style={styles.label}>Nombre completo del paciente *</Text>
        <TextInput
          style={[styles.input, mostrar('nombre') ? styles.inputError : null]}
          placeholder="Ej: María González Pérez"
          placeholderTextColor={colors.muted}
          value={nombre}
          onChangeText={setNombre}
          autoCapitalize="words"
          maxLength={60}
        />
        {mostrar('nombre') && <Text style={styles.error}>{errores.nombre}</Text>}

        <Text style={styles.label}>RUT del paciente *</Text>
        <TextInput
          style={[styles.input, mostrar('rut') ? styles.inputError : null]}
          placeholder="Solo números, 8 a 9 dígitos (sin puntos ni guion)"
          placeholderTextColor={colors.muted}
          value={rut}
          onChangeText={(t) => setRut(t.replace(/\D/g, '').slice(0, 9))}
          keyboardType="number-pad"
          maxLength={9}
        />
        {mostrar('rut') && <Text style={styles.error}>{errores.rut}</Text>}

        <Text style={styles.label}>Motivo de consulta (opcional)</Text>
        <TextInput
          style={[styles.input, styles.multiline, mostrar('motivo') ? styles.inputError : null]}
          placeholder="Cuéntanos brevemente el motivo de tu consulta"
          placeholderTextColor={colors.muted}
          value={motivo}
          onChangeText={setMotivo}
          multiline
          maxLength={200}
        />
        <Text style={styles.counter}>{motivo.length}/200</Text>
        {mostrar('motivo') && <Text style={styles.error}>{errores.motivo}</Text>}

        {errorEnvio && <Text style={[styles.error, { marginTop: 10 }]}>{errorEnvio}</Text>}

        <Pressable style={[common.primaryButton, { marginTop: 18 }]} onPress={onConfirmar}>
          <Text style={common.primaryButtonText}>Confirmar reserva</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  content: { padding: 16, paddingBottom: 48 },
  profRow: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  profName: { fontSize: 16, fontWeight: '800', color: colors.text },
  profEsp: { fontSize: 13, color: colors.primaryDark, fontWeight: '600', marginTop: 2 },
  profPrice: { fontSize: 13, color: colors.muted, marginTop: 2 },
  label: { fontSize: 14, fontWeight: '700', color: colors.text, marginTop: 18, marginBottom: 8 },
  chipRow: { gap: 8 },
  dateChip: {
    width: 78, alignItems: 'center', paddingVertical: 10, borderRadius: 14, borderWidth: 1,
    borderColor: colors.border, backgroundColor: colors.card,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipDisabled: { backgroundColor: colors.disabled, opacity: 0.6 },
  textActive: { color: '#fff' },
  dateDay: { fontSize: 12, color: colors.muted, textTransform: 'uppercase', fontWeight: '700' },
  dateNum: { fontSize: 22, fontWeight: '800', color: colors.text },
  dateMes: { fontSize: 12, color: colors.muted, textTransform: 'uppercase' },
  dateFree: { fontSize: 10, color: colors.primaryDark, marginTop: 3, fontWeight: '700' },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  timeChip: {
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, borderWidth: 1,
    borderColor: colors.border, backgroundColor: colors.card,
  },
  timeText: { fontWeight: '700', color: colors.text },
  hint: { color: colors.muted, fontSize: 13 },
  input: {
    backgroundColor: colors.card, borderRadius: 12, borderWidth: 1, borderColor: colors.border,
    paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: colors.text,
  },
  inputError: { borderColor: colors.danger },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  counter: { alignSelf: 'flex-end', color: colors.muted, fontSize: 12, marginTop: 4 },
  error: { color: colors.danger, fontSize: 13, marginTop: 6 },
  confirm: { alignItems: 'center', gap: 6, alignSelf: 'stretch', padding: 22 },
  check: { fontSize: 46 },
  confirmTitle: { fontSize: 22, fontWeight: '800', color: colors.primaryDark },
  confirmText: { color: colors.muted, fontSize: 14, textAlign: 'center' },
  confirmProf: { fontSize: 17, fontWeight: '800', color: colors.text, marginTop: 6 },
  confirmEsp: { color: colors.muted, fontSize: 13 },
  confirmDate: { fontSize: 16, fontWeight: '800', color: colors.primary, textTransform: 'capitalize', marginVertical: 4 },
});
