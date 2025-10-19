export interface Proyecto {
  id?: number;               
  titulo: string;
  descripcion?: string;
  fechaInicio: string;        
  fechaFin?: string;
  estudianteId: number;
  nombreEstudiante?: string;
  tutorId: number;
  nombreTutor?: string;
    creadorId: number;
  nombreCreador?: string;
}