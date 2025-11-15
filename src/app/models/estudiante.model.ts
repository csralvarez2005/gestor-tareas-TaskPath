import { Cargo } from './cargo.model';
import { Programa } from './programa.model';

export interface Estudiante {
  id?: number;
  nombre: string;
  documento: string;
  tipoDocumento: 'CC' | 'TI' | 'PASAPORTE' | 'CE';
  sexo: 'MASCULINO' | 'FEMENINO' | 'OTRO';
  lugarNacimiento?: string | null;
  fechaNacimiento?: string | null;
  barrio?: string | null; 
  direccion?: string | null;
  celular?: string | null;
  correo?: string | null;
  licenciaConduccion?: string | null;
  libretaMilitar?: string | null;
  estadoCivil?: string | null; 
  numeroHijos?: number | null;
  eps?: string | null;
  tipoEps?: string | null; 
  semestre?: number | null;
  programaId?: number | null; 
  programa?: Programa | null;
  password?: string;
  imagen?: string | null;
  curriculo?: string | null;
  cargo?: Cargo | null;  
  nivelEducativo?: string | null;         
  colegio?: string | null;                
  estudiosSuperiores?: string | null;     
  tituloObtenido?: string | null;        
}