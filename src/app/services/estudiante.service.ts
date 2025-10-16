import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estudiante } from '../models/estudiante.model'; 

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {

  private apiUrl = 'http://localhost:4201/estudiantes';

  constructor(private http: HttpClient) {}

  listar(): Observable<Estudiante[]> {
    return this.http.get<Estudiante[]>(this.apiUrl);
  }

  obtenerPorId(id: number): Observable<Estudiante> {
    return this.http.get<Estudiante>(`${this.apiUrl}/${id}`);
  }

crear(estudiante: Estudiante, imagen?: File, curriculo?: File): Observable<Estudiante> {
  const formData = new FormData();
  formData.append(
    'estudiante',
    new Blob([JSON.stringify(estudiante)], { type: 'application/json' })
  );
  if (imagen) {
    formData.append('imagen', imagen);
  }
  if (curriculo) {
    formData.append('curriculo', curriculo);
   }  
  return this.http.post<Estudiante>(this.apiUrl, formData);
}

 actualizar(id: string, estudiante: Estudiante, imagen?: File, curriculo?: File): Observable<Estudiante> {
  const formData = new FormData();
  formData.append('estudiante', new Blob([JSON.stringify(estudiante)], { type: 'application/json' }));

  if (imagen) {
    formData.append('imagen', imagen);
  }
  if (curriculo) {
    formData.append('curriculo', curriculo);
  }

  return this.http.put<Estudiante>(`${this.apiUrl}/estudiantes/${id}`, formData);
}

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
