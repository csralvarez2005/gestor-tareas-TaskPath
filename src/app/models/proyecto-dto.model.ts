export interface Proyecto {
  id?: number;
  titulo: string;
  descripcion?: string;
  fechaInicio: string;
  fechaFin?: string | null;
  estudianteId: number | null;
  tutorId: number | null;
  creadorId: number | null;
  programaId: number | null;
  nombreEstudiante?: string; 
  nombreTutor?: string;     
  nombreCreador?: string;    
}