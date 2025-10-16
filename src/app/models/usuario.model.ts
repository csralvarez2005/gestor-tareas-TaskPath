
import { Cargo } from './cargo.model';  

export interface Usuario {
  id: number;              
  nombre: string;
  correo: string;
  password: string;
  celular?: string;
  imagen?: string;
  cargo?: Cargo | null;        
}
