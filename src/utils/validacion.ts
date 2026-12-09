export interface DatosReserva {
  fecha: string | null;
  hora: string | null;
  nombre: string;
  rut: string;
  motivo: string;
}

export type ErroresReserva = Partial<Record<keyof DatosReserva, string>>;

const REGEX_NOMBRE = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ'’-]{2,}(\s+[A-Za-zÁÉÍÓÚÜÑáéíóúüñ'’-]{2,})+$/;

export function validarReserva(d: DatosReserva): ErroresReserva {
  const e: ErroresReserva = {};
  if (!d.fecha) e.fecha = 'Selecciona una fecha de atención.';
  if (!d.hora) e.hora = 'Selecciona un horario disponible.';

  const nombre = d.nombre.trim().replace(/\s+/g, ' ');
  if (!nombre) e.nombre = 'Ingresa el nombre completo del paciente.';
  else if (!REGEX_NOMBRE.test(nombre))
    e.nombre = 'Ingresa nombre y apellido (solo letras).';
  else if (nombre.length > 60) e.nombre = 'El nombre no puede superar los 60 caracteres.';

  if (!d.rut) e.rut = 'Ingresa el RUT del paciente.';
  else if (!/^\d{8,9}$/.test(d.rut)) e.rut = 'El RUT debe tener entre 8 y 9 dígitos (sin puntos ni guion).';

  if (d.motivo.length > 200) e.motivo = 'El motivo no puede superar los 200 caracteres.';
  return e;
}
