export interface Tarea {
  id: number;
  nombreTarea: string; 
  descripcion: string;  
  estado: string;  
  fechaAsignacion: string;  
  fechaVencimiento: string; 
  avanceEstudiante: string;  
  comentariosTutor: string; 
  prioridad: number; 
  historialActualizaciones: string[]; 
  etiquetas: string[]; 
  tipoTarea: string;  
  tiempoEstimado: number; 
  estudianteId: number; 
  tutorId: number; 
  creadorId: number;  
  proyectoId: number; 
  imagenAvanceEstudiante?: string;
  fechaLimite: Date | null;  
}