import { Cargo } from './cargo.model';
export interface Estudiante {
  id?: number;
  nombre: string;
  programaAcademico: string;
  semestre: number;
  celular: string;
  correo: string;
  documento: string;
  password?: string;
  imagen?: string;
  idUsuario?: number;
  cargo: Cargo;  
  tipoDocumento: 'CC' | 'TI' | 'PASAPORTE' | 'CE';
  sexo: 'MASCULINO' | 'FEMENINO' | 'OTRO';
   curriculo?: string;
}
