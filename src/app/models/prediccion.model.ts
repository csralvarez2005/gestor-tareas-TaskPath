export interface Prediccion {
id?: number;
nombre: string;

estudianteId?: number;
proyectoId?: number;
tareaId?: number;

tareasTotales: number;
tareasATiempo: number;
tareasFueraTiempo: number;
tareasInconclusas: number;

porcentajeAprobado: number;
nivelRiesgo: string;

fechaRegistro?: string; // por si en el futuro agregas timestamp
}