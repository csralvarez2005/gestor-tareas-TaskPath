export interface EstudianteSimple {
  id: number;
  nombre: string;
  estado: string;  // "Activo" o "Inactivo"
  programa: {
    id: number;
    nombre: string;
  };
}