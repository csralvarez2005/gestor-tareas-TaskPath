import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Proyecto } from '../../app/models/proyecto-dto.model';
import { Usuario } from '../../app/models/usuario.model';
import { EstudianteSimple } from '../models/EstudianteSimple'; // 👈 usamos el modelo simplificado

@Injectable({ providedIn: 'root' })
export class ProyectoService {
  // ✅ URL base que debe apuntar al controlador del backend
  private baseUrl = 'https://taskpathbackend.onrender.com/proyectos';
  private estudiantesUrl = 'https://taskpathbackend.onrender.com/estudiantes'; // Este URL puede variar dependiendo del backend
  private programasUrl = 'https://taskpathbackend.onrender.com//programas/activos';  // ✅ URL corregida para los programas activos

  constructor(private http: HttpClient) {}

  // 🔹 Crear un proyecto
  crearProyecto(dto: Proyecto): Observable<Proyecto> {
    return this.http.post<Proyecto>(`${this.baseUrl}`, dto);
  }

  // 🔹 Obtener un proyecto por ID
  obtenerProyecto(id: number): Observable<Proyecto> {
    return this.http.get<Proyecto>(`${this.baseUrl}/${id}`);
  }

  // 🔹 Listar todos los proyectos
  listarProyectos(): Observable<Proyecto[]> {
    return this.http.get<Proyecto[]>(`${this.baseUrl}`);
  }

  // 🔹 Eliminar un proyecto
  eliminarProyecto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  // 🔹 Listar proyectos por estudiante
  listarProyectosPorEstudiante(estudianteId: number): Observable<Proyecto[]> {
    return this.http.get<Proyecto[]>(`${this.baseUrl}/estudiante/${estudianteId}`);
  }

  // 🔹 Listar proyectos por tutor
  listarProyectosPorTutor(tutorId: number): Observable<Proyecto[]> {
    return this.http.get<Proyecto[]>(`${this.baseUrl}/tutor/${tutorId}`);
  }

  // 🔹 Listar proyectos por creador
  listarProyectosPorCreador(creadorId: number): Observable<Proyecto[]> {
    return this.http.get<Proyecto[]>(`${this.baseUrl}/creador/${creadorId}`);
  }

  // 🔹 Listar todos los tutores disponibles
  listarTutores(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`http://localhost:4201/usuarios/tutores`);
  }

  // 🔹 Listar todos los estudiantes disponibles (simplificados)
  listarEstudiantes(): Observable<EstudianteSimple[]> {
    return this.http.get<{ content: EstudianteSimple[] }>(this.estudiantesUrl)
      .pipe(map(response => response.content));   // 👈 extraemos directamente el array
  }

  // 🔹 Listar todos los programas activos
  listarProgramas(): Observable<any[]> {
    return this.http.get<any[]>(this.programasUrl); // Usamos el URL correcto
  }
    // 🔹 Actualizar un proyecto
  actualizarProyecto(id: number, proyecto: Proyecto): Observable<Proyecto> {
    return this.http.put<Proyecto>(`${this.baseUrl}/${id}`, proyecto);
  }
}
