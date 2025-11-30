import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tarea } from '../models/tarea.model';

@Injectable({
  providedIn: 'root'
})
export class TareaService {

  private baseUrl = 'https://taskpathbackend.onrender.com/tareas';  // URL de tu backend

 constructor(private http: HttpClient) {}

  // Crear tarea
  crearTarea(tarea: Tarea): Observable<Tarea> {
    return this.http.post<Tarea>(this.baseUrl, tarea);
  }

  // Obtener todas las tareas
  obtenerTodas(): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(this.baseUrl);
  }

  // Obtener tarea por ID
  obtenerPorId(id: number): Observable<Tarea> {
    return this.http.get<Tarea>(`${this.baseUrl}/${id}`);
  }

  // Obtener tareas por estado
  obtenerPorEstado(estado: string): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(`${this.baseUrl}/estado/${estado}`);
  }

  // Obtener tareas por estudiante
  obtenerPorEstudiante(estudianteId: number): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(`${this.baseUrl}/estudiante/${estudianteId}`);
  }

  // Eliminar tarea
  eliminarTarea(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  // Actualizar tarea
  actualizarTarea(id: number, tarea: Tarea): Observable<Tarea> {
    return this.http.put<Tarea>(`${this.baseUrl}/${id}`, tarea);
  }

}
