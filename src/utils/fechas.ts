const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

const pad = (n: number) => String(n).padStart(2, '0');

export const aISO = (d: Date): string =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const desdeISO = (iso: string): Date => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};

/** Fechas (ISO) de los próximos `cantidad` días en que el profesional atiende. */
export function proximosDias(diasAtencion: number[], cantidad = 21): string[] {
  const resultado: string[] = [];
  const hoy = new Date();
  for (let i = 0; i < cantidad; i++) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + i);
    if (diasAtencion.includes(d.getDay())) resultado.push(aISO(d));
  }
  return resultado;
}

export function esPasada(fecha: string, hora: string, ahora = new Date()): boolean {
  const [h, m] = hora.split(':').map(Number);
  const d = desdeISO(fecha);
  d.setHours(h, m, 0, 0);
  return d.getTime() <= ahora.getTime();
}

export function diaCorto(iso: string): { dia: string; numero: string; mes: string } {
  const d = desdeISO(iso);
  return {
    dia: DIAS[d.getDay()].slice(0, 3),
    numero: String(d.getDate()),
    mes: MESES[d.getMonth()].slice(0, 3),
  };
}

export function formatearFecha(iso: string): string {
  const d = desdeISO(iso);
  return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`;
}

export function formatearCLP(valor: number): string {
  return '$' + String(valor).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
