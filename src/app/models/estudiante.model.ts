import { Cargo } from './cargo.model';
import { Programa } from './programa.model';

export interface Estudiante {
  id?: number;
  nombre: string;
  documento: string;
  tipoDocumento: 'CC' | 'TI' | 'PASAPORTE' | 'CE';
  sexo: 'MASCULINO' | 'FEMENINO' | 'OTRO';
  semestre: number;
  celular: string;
  correo: string;
  password?: string;
  imagen?: string | null;
  curriculo?: string | null;
  cargo?: Cargo;
  programa?: Programa | null;
}