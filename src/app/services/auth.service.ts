import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthResponse } from '../models/auth-response.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:4201/auth'; 
  private usuarioActual?: AuthResponse;

  constructor(private http: HttpClient) {
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
      this.usuarioActual = JSON.parse(usuarioGuardado);
    }
  }

  // 🔹 Login contra el backend
  login(username: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { username, password }).pipe(
      tap(usuario => {
        if (usuario) {
          this.usuarioActual = usuario;
          localStorage.setItem('usuario', JSON.stringify(usuario));
          // Opcional: guardar token aparte
          localStorage.setItem('token', usuario.token);
        }
      })
    );
  }

  // 🔹 Logout
  logout() {
    this.usuarioActual = undefined;
    localStorage.removeItem('usuario');
    localStorage.removeItem('token');
  }

  // 🔹 Verificar autenticación
  isAuthenticated(): boolean {
    return !!this.getUsuarioActual();
  }

  // 🔹 Obtener usuario actual
  getUsuarioActual(): AuthResponse | undefined {
    if (!this.usuarioActual) {
      const usuarioGuardado = localStorage.getItem('usuario');
      if (usuarioGuardado) {
        this.usuarioActual = JSON.parse(usuarioGuardado);
      }
    }
    return this.usuarioActual;
  }

  // 🔹 Obtener ID del usuario actual
  getUsuarioId(): number | null {
    return this.getUsuarioActual()?.id ?? null;
  }

  // 🔹 Verificar si el usuario tiene un rol específico
  tieneRol(nombreRol: string): boolean {
    return this.getUsuarioActual()?.rol === nombreRol;
  }
}
