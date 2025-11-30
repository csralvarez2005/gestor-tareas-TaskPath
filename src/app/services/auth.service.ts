import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthResponse, Cargo } from '../models/auth-response.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'https://taskpathbackend.onrender.com/auth'; 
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
        // 🧩 Aseguramos que el campo 'cargo' exista con todos los datos requeridos
        const cargoParcial: Partial<Cargo> = { nombreCargo: usuario['rol'] || 'ESTUDIANTE' };
        usuario.cargo = {
          id: cargoParcial.id ?? -1,                // Valor por defecto si no viene del backend
          codigoCargo: cargoParcial.codigoCargo ?? 'N/A',
          nombreCargo: cargoParcial.nombreCargo ?? 'SIN ROL',
          estado: cargoParcial.estado ?? 'ACTIVO'
        };

        // 🔹 Guardar usuario y token en memoria/localStorage
        this.usuarioActual = usuario;
        localStorage.setItem('usuario', JSON.stringify(usuario));

        if (usuario.token) {
          localStorage.setItem('token', usuario.token);
        }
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

  // 🔹 Obtener rol/cargo del usuario actual
  getRol(): string {
    return this.getUsuarioActual()?.cargo?.nombreCargo ?? '';
  }

  // 🔹 Verificar si el usuario tiene un rol específico
  tieneRol(nombreRol: string): boolean {
    const rol = this.getRol();
    return rol.toUpperCase() === nombreRol.toUpperCase();
  }

  // 🔹 Verificar si el usuario pertenece a un grupo de roles
  tieneAlgunRol(roles: string[]): boolean {
    const rol = this.getRol().toUpperCase();
    return roles.map(r => r.toUpperCase()).includes(rol);
  }
}
