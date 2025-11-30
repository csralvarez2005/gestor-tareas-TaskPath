import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Programa } from '../models/programa.model';

@Injectable({
  providedIn: 'root'
})
export class ProgramaService {

  private apiUrl = 'https://taskpathbackend.onrender.com/programas'; 

  constructor(private http: HttpClient) {}

  // 🔹 GET /programas → listar todos
  listarProgramas(): Observable<Programa[]> {
    return this.http.get<Programa[]>(this.apiUrl);
  }

  // 🔹 POST /programas → crear un programa
  crearPrograma(programa: Programa): Observable<Programa> {
    return this.http.post<Programa>(this.apiUrl, programa);
  }

  // 🔹 GET /programas/activos → listar solo nombre y tipoPrograma
  buscarProgramasActivosNivel2(): Observable<Partial<Programa>[]> {
    return this.http.get<Partial<Programa>[]>(`${this.apiUrl}/activos`);
  }

  // 🔹 POST /programas/masivo → crear varios programas
  crearProgramas(programas: Programa[]): Observable<Programa[]> {
    return this.http.post<Programa[]>(`${this.apiUrl}/masivo`, programas);
  }
}
