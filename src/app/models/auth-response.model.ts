export interface Cargo {
  id: number;
  codigoCargo: string;
  nombreCargo?: string;  
  estado: string;
  programaId?: number;   
}
export interface AuthResponse {
  id: number;           
  nombre: string;       
  correo: string;       
  documento?: string;   
  tipoDocumento?: string;
  sexo?: string;         
  semestre?: number;    
  celular?: string;      
  imagen?: string;      
  cargo: Cargo;          
  token?: string;       
  rol?: string;  
}