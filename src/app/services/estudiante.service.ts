import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Estudiante } from '../models/estudiante.model';
import { Programa } from '../models/programa.model';
import { EstudianteSimple } from '../models/EstudianteSimple';

export interface PageEstudiante {
  content: Estudiante[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
}

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {

  private apiUrl = 'https://taskpathbackend.onrender.com/estudiantes';
  private programasUrl = 'https://taskpathbackend.onrender.com/programas';

  constructor(private http: HttpClient) {}

  /** 🔹 Listar todos los estudiantes */

  listar(page: number = 0, size: number = 10): Observable<PageEstudiante> {
    return this.http.get<PageEstudiante>(`${this.apiUrl}?page=${page}&size=${size}`);
  }

  /** 🔹 Obtener estudiante por ID */
  obtenerPorId(id: number): Observable<Estudiante> {
    return this.http.get<Estudiante>(`${this.apiUrl}/${id}`);
  }

  /** 🔹 Crear estudiante (con imagen y curriculo opcionales) */
  crear(estudiante: Estudiante, imagen?: File, curriculo?: File): Observable<Estudiante> {
    const formData = this.crearFormData(estudiante, imagen, curriculo);
    return this.http.post<Estudiante>(this.apiUrl, formData);
  }

  /** 🔹 Actualizar estudiante */
  actualizar(id: number, estudiante: Estudiante, imagen?: File, curriculo?: File): Observable<Estudiante> {
    const formData = this.crearFormData(estudiante, imagen, curriculo);
    return this.http.put<Estudiante>(`${this.apiUrl}/${id}`, formData);
  }

  /** 🔹 Eliminar estudiante */
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /** 🔹 Obtener lista de programas (solo id + nombre en backend) */
  obtenerProgramasActivos(): Observable<Programa[]> {
    return this.http.get<Programa[]>(`${this.programasUrl}/activos`);
  }

  /** 🧩 Método auxiliar: crea correctamente el FormData esperado por el backend */
  private crearFormData(estudiante: Estudiante, imagen?: File, curriculo?: File): FormData {
    const formData = new FormData();

    // ✅ El backend espera programa solo con ID
    const estudiantePayload = {
      ...estudiante,
      programa: estudiante.programa ? { id: estudiante.programa.id } : null
    };

    formData.append(
      'estudiante',
      new Blob([JSON.stringify(estudiantePayload)], { type: 'application/json' })
    );

    if (imagen) formData.append('imagen', imagen);
    if (curriculo) formData.append('curriculo', curriculo);

    return formData;
  }
  /** 🔹 Obtener estudiantes por programaId */
 

    // Obtener estudiantes por programa
  obtenerEstudiantesPorPrograma(programaId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/programa/${programaId}`);
  }
}

