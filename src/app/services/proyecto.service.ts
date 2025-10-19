import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Proyecto } from '../../app/models/proyecto-dto.model';
import { Usuario } from '../../app/models/usuario.model';
import { Estudiante } from '../../app/models/estudiante.model';

@Injectable({ providedIn: 'root' })
export class ProyectoService {
  private baseUrl = 'http://localhost:4201/proyectos';
  private estudiantesUrl = 'http://localhost:4201/estudiantes';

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

  // 🔹 Listar proyectos por creador
  listarProyectosPorCreador(creadorId: number): Observable<Proyecto[]> {
    return this.http.get<Proyecto[]>(`${this.baseUrl}/creador/${creadorId}`);
  }

  // 🔹 Listar todos los tutores (desde ProyectoController)
  listarTutores(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.baseUrl}/tutores`);
  }

  // 🔹 Listar estudiantes (para selects en formularios)
  listarEstudiantes(): Observable<Estudiante[]> {
    return this.http.get<Estudiante[]>(this.estudiantesUrl);
  }
}
