import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Cita } from '../types';
import { esPasada } from '../utils/fechas';

const STORAGE_KEY = 'citas_v1';

type NuevaCita = Omit<Cita, 'id' | 'creadaEn'>;

interface CitasContextValue {
  citas: Cita[];
  proxima: Cita | null;
  cargando: boolean;
  estaOcupado: (profesionalId: string, fecha: string, hora: string) => boolean;
  reservar: (datos: NuevaCita) => Cita | null;
  cancelar: (id: string) => void;
}

const CitasContext = createContext<CitasContextValue | undefined>(undefined);

const ordenar = (a: Cita, b: Cita) => `${a.fecha} ${a.hora}`.localeCompare(`${b.fecha} ${b.hora}`);

export function CitasProvider({ children }: { children: React.ReactNode }) {
  const [citas, setCitas] = useState<Cita[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => raw && setCitas(JSON.parse(raw) as Cita[]))
      .catch(() => undefined)
      .finally(() => setCargando(false));
  }, []);

  useEffect(() => {
    if (!cargando) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(citas)).catch(() => undefined);
  }, [citas, cargando]);

  const estaOcupado = useCallback(
    (profesionalId: string, fecha: string, hora: string) =>
      citas.some((c) => c.profesionalId === profesionalId && c.fecha === fecha && c.hora === hora),
    [citas]
  );

  const reservar = useCallback(
    (datos: NuevaCita): Cita | null => {
      if (estaOcupado(datos.profesionalId, datos.fecha, datos.hora)) return null;
      const nueva: Cita = {
        ...datos,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        creadaEn: new Date().toISOString(),
      };
      setCitas((prev) => [...prev, nueva].sort(ordenar));
      return nueva;
    },
    [estaOcupado]
  );

  // Al cancelar, la cita se elimina y el horario vuelve a quedar disponible.
  const cancelar = useCallback((id: string) => {
    setCitas((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const proxima = useMemo(
    () => citas.filter((c) => !esPasada(c.fecha, c.hora)).sort(ordenar)[0] ?? null,
    [citas]
  );

  const value = useMemo(
    () => ({ citas, proxima, cargando, estaOcupado, reservar, cancelar }),
    [citas, proxima, cargando, estaOcupado, reservar, cancelar]
  );

  return <CitasContext.Provider value={value}>{children}</CitasContext.Provider>;
}

export function useCitas(): CitasContextValue {
  const ctx = useContext(CitasContext);
  if (!ctx) throw new Error('useCitas debe usarse dentro de CitasProvider');
  return ctx;
}
