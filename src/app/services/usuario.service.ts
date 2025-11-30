import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private apiUrl = 'https://taskpathbackend.onrender.com/usuarios'; 

  constructor(private http: HttpClient) {}


  // 🔹 Obtener todos los usuarios
  listarUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl);
  }

  // 🔹 Obtener usuario por ID
  obtenerUsuarioPorId(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.apiUrl}/${id}`);
  }

  // 🔹 Crear usuario (sin imagen)
  crearUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.apiUrl, usuario);
  }

  // 🔹 Crear usuario con imagen (FormData)
crearUsuarioConImagen(usuario: Usuario, file: File): Observable<Usuario> {
  const formData = new FormData();
  formData.append(
    'usuario',
    new Blob([JSON.stringify(usuario)], { type: 'application/json' })
  );
  formData.append('imagen', file);
  return this.http.post<Usuario>(this.apiUrl, formData);
}

  // 🔹 Actualizar usuario
  actualizarUsuario(id: number, usuario: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.apiUrl}/${id}`, usuario);
  }

  // 🔹 Eliminar usuario
  eliminarUsuario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
