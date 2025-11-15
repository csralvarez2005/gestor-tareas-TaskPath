import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AuthResponse } from '../../models/auth-response.model';
import Swal from 'sweetalert2';   // 👈 Importa SweetAlert2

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
  cargando: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    if (!this.correo || !this.password) {
      Swal.fire({
        title: 'Atención',
        text: 'Por favor ingresa correo y contraseña',
        icon: 'info',
        timer: 5000,
        timerProgressBar: true,
        showConfirmButton: false
      });
      return;
    }

    this.cargando = true;

    this.authService.login(this.correo, this.password).subscribe({
      next: (usuario: AuthResponse) => {
        this.cargando = false;
        localStorage.setItem('usuario', JSON.stringify(usuario));

        // ✅ Mensaje de bienvenida con SweetAlert2
        Swal.fire({
          title: '¡Acceso concedido!',
          html: `Bienvenido <b>${usuario.nombre}</b> al sistema <b>TaskPath</b>`,
          icon: 'success',
          timer: 10000,          // ⏳ dura 10 segundos
          timerProgressBar: true,
          showConfirmButton: false,
          position: 'center'
        });

        const rol = usuario.cargo?.nombreCargo?.toUpperCase();

        if (rol === 'ADMINISTRADOR' || rol === 'COORDINADOR DE PRACTICAS' || rol === 'TUTOR') {
          this.router.navigate(['/panel-admin']);
        } else if (rol === 'ESTUDIANTE') {
          this.router.navigate(['/panel-estudiante']);
        } else {
          this.router.navigate(['/tasks']);
        }
      },
      error: (err) => {
        this.cargando = false;
        if (err.status === 401) {
          Swal.fire({
            title: 'Acceso denegado',
            text: 'Credenciales incorrectas',
            icon: 'error',
            timer: 5000,
            timerProgressBar: true,
            showConfirmButton: false
          });
        } else {
          Swal.fire({
            title: 'Error',
            text: 'Error en el servidor. Intenta más tarde',
            icon: 'error',
            timer: 5000,
            timerProgressBar: true,
            showConfirmButton: false
          });
        }
      }
    });
  }
}
