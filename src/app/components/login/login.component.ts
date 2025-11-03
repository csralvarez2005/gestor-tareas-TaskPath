import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AuthResponse } from '../../models/auth-response.model';
import { NotificationService } from '../../services/notification.service';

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
    private router: Router,
    private notify: NotificationService   
  ) {}

  login() {
    if (!this.correo || !this.password) {
      this.notify.info('Por favor ingresa correo y contraseña');
      return;
    }

    this.cargando = true;

    this.authService.login(this.correo, this.password).subscribe({
      next: (usuario: AuthResponse) => {
        this.notify.success(`Bienvenido ${usuario.nombre} 👋`);

        localStorage.setItem('usuario', JSON.stringify(usuario));
        this.cargando = false;

        setTimeout(() => this.router.navigate(['/tasks']), 1000);
      },
      error: (err) => {
        if (err.status === 401) {
          this.notify.error('Correo o contraseña incorrectos ❌');
        } else {
          this.notify.error('Error en el servidor. Intenta más tarde ⚠️');
        }
        this.cargando = false;
      }
    });
  }
}

