export interface Especialidad {
  id: string;
  nombre: string;
  icono: string;
  descripcion: string;
}

export interface Profesional {
  id: string;
  nombre: string;
  especialidadId: string;
  descripcion: string;
  valorConsulta: number;
  foto: string;
  /** Días de atención: 0 = domingo ... 6 = sábado */
  diasAtencion: number[];
  horarios: string[];
}

export interface Cita {
  id: string;
  profesionalId: string;
  fecha: string; // YYYY-MM-DD
  hora: string; // HH:mm
  paciente: string;
  rut: string;
  motivo: string;
  creadaEn: string;
}

export type RootStackParamList = {
  Inicio: undefined;
  Profesionales: { especialidadId?: string } | undefined;
  Reserva: { profesionalId: string };
  MisHoras: undefined;
};
