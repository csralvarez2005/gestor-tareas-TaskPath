import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AuthResponse } from '../../models/auth-response.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  correo: string = '';
  password: string = '';
  mensaje: string = '';
  esExito: boolean = false;
  cargando: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    if (!this.correo || !this.password) {
      this.mensaje = 'Por favor ingresa correo y contraseña';
      this.esExito = false;
      return;
    }

    this.cargando = true;
    this.mensaje = '';

    this.authService.login(this.correo, this.password).subscribe({
      next: (usuario: AuthResponse) => {
        this.mensaje = `Bienvenido ${usuario.nombre}`;
        this.esExito = true;

        // Guardar sesión en localStorage
        localStorage.setItem('usuario', JSON.stringify(usuario));

        this.cargando = false;

        // Redirigir a /tasks
        setTimeout(() => this.router.navigate(['/tasks']), 1000);
      },
      error: (err) => {
        if (err.status === 401) {
          this.mensaje = 'Correo o contraseña incorrectos';
        } else {
          this.mensaje = 'Error en el servidor. Intenta más tarde';
        }
        this.esExito = false;
        this.cargando = false;
      }
    });
  }
}

