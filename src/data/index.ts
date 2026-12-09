import especialidadesJson from './especialidades.json';
import profesionalesJson from './profesionales.json';
import { Especialidad, Profesional } from '../types';

export const especialidades = especialidadesJson as Especialidad[];
export const profesionales = profesionalesJson as Profesional[];

export const getProfesional = (id: string) => profesionales.find((p) => p.id === id);
export const getEspecialidad = (id: string) => especialidades.find((e) => e.id === id);
