import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { UsuarioService } from '../../services/usuario.service';
import { Usuario } from '../../models/usuario.model';
import { Cargo } from '../../models/cargo.model';
import { CargoService } from '../../services/cargo.service';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { LoadingService } from '../../services/loading.service';
import { SpinnerComponent } from '../spinner/spinner.component';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SpinnerComponent
  ],
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent implements OnInit {
  
  usuario: Usuario = {
    id: 0,
    nombre: '',
    correo: '',
    password: '',
    celular: '',
    imagen: '',
    cargo: null
  };

  idUsuario?: number;
  editarCorreo = false;
  selectedFile?: File;
  cargoSeleccionado?: Cargo;
  cargosDisponibles: Cargo[] = [];
  

  constructor(
    private usuarioService: UsuarioService,
    private cargoService: CargoService,
    private authService: AuthService,
    private router: Router,
    private notificationService: NotificationService,
    private loadingService: LoadingService // 👈 sigue siendo privado
  ) {}

  // ✅ Getter público para exponer solo lo necesario al template
  get isLoading$() {
    return this.loadingService.isLoading$;
  }

  ngOnInit(): void {    
    const usuarioActual = this.authService.getUsuarioActual();

    if (usuarioActual) {
      this.idUsuario = usuarioActual.id;
      this.usuarioService.obtenerUsuarioPorId(this.idUsuario).subscribe({
        next: (data) => (this.usuario = data),
        error: () => {
          this.notificationService.show('Error al cargar los datos del usuario.', 'error', 10000);
        }
      });
    } else {
      this.idUsuario = undefined;
      this.usuario = {
        id: 0,
        nombre: '',
        correo: '',
        password: '',
        celular: '',
        imagen: '',
        cargo: null
      };
    }

    this.cargoService.getAll().subscribe({
      next: (data) => (this.cargosDisponibles = data),
      error: () => {
        this.notificationService.show('Error al cargar la lista de cargos disponibles.', 'error', 10000);
      }
    });
  }

 guardarCambios() {
  if (!this.usuario) return;

  this.usuario.cargo = this.cargoSeleccionado ?? null;

  if (this.idUsuario) {
    // 🔹 MODO EDICIÓN
    this.usuarioService.actualizarUsuario(this.idUsuario, this.usuario).subscribe({
      next: (data) => {
        this.usuario = data;
        this.editarCorreo = false;
        this.notificationService.show('Perfil actualizado correctamente.', 'success', 5000);
      },
      error: () => {
        this.notificationService.show('Error al actualizar el perfil. Inténtalo de nuevo.', 'error', 5000);
      }
    });

  } else {
    // 🔹 MODO CREACIÓN
    this.loadingService.show();

    const request$ = this.selectedFile
      ? this.usuarioService.crearUsuarioConImagen(this.usuario, this.selectedFile)
      : this.usuarioService.crearUsuario(this.usuario);

    const SPINNER_DURATION = 3000; // ⏳ spinner visible mínimo 3s
    const NOTIFICATION_DURATION = 5000; // ⏰ notificación dura 5s

    request$
      .pipe(finalize(() => {
        // Oculta el spinner después del tiempo mínimo
        setTimeout(() => this.loadingService.hide(), SPINNER_DURATION);
      }))
      .subscribe({
        next: () => {
          // Muestra notificación y redirige
          setTimeout(() => {
            this.notificationService.show(
              'Usuario creado correctamente.',
              'success',
              NOTIFICATION_DURATION
            );

            // Redirige al login cuando termina la notificación
            setTimeout(() => {
              this.router.navigate(['/login']);
            }, NOTIFICATION_DURATION);

          }, SPINNER_DURATION);
        },
        error: () => {
          setTimeout(() => {
            this.notificationService.show(
              'Error al crear el usuario. Revisa los datos e inténtalo de nuevo.',
              'error',
              5000
            );
          }, SPINNER_DURATION);
        }
      });
  }
}

  eliminarCuenta() {
    if (this.idUsuario && confirm('¿Seguro que deseas eliminar tu cuenta? Esta acción es irreversible.')) {
      this.usuarioService.eliminarUsuario(this.idUsuario).subscribe({
        next: () => {
          this.notificationService.show('Cuenta eliminada correctamente. Serás redirigido al login.', 'info', 10000);
          this.authService.logout();
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        },
        error: () => {
          this.notificationService.show('Error al eliminar la cuenta. Contacta con soporte.', 'error', 10000);
        }
      });
    }
  }

  get inicialUsuario(): string {
    return this.usuario?.nombre ? this.usuario.nombre.charAt(0).toUpperCase() : 'U';
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.usuario.imagen = reader.result as string;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  habilitarEdicionCorreo() {
    this.editarCorreo = true;
  }
}
