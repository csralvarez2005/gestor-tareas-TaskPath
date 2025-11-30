import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cargo } from '../models/cargo.model';

@Injectable({
  providedIn: 'root'
})
export class CargoService {

  private apiUrl = 'https://taskpathbackend.onrender.com/cargos'; 

  constructor(private http: HttpClient) {}

  // 🔹 Obtener todos los cargos
  getAll(): Observable<Cargo[]> {
    return this.http.get<Cargo[]>(this.apiUrl);
  }

  // 🔹 Obtener un cargo por ID
  getById(id: number): Observable<Cargo> {
    return this.http.get<Cargo>(`${this.apiUrl}/${id}`);
  }

  // 🔹 Crear un nuevo cargo
  create(cargo: Cargo): Observable<Cargo> {
    return this.http.post<Cargo>(this.apiUrl, cargo);
  }

  // 🔹 Actualizar un cargo existente
  update(id: number, cargo: Cargo): Observable<Cargo> {
    return this.http.put<Cargo>(`${this.apiUrl}/${id}`, cargo);
  }

  // 🔹 Eliminar un cargo
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // 🔹 Filtrar cargos por lista de IDs
  getByIds(ids: number[]): Observable<Cargo[]> {
    const params = ids.map(id => `ids=${id}`).join('&');
    return this.http.get<Cargo[]>(`${this.apiUrl}/filtrar?${params}`);
  }
}