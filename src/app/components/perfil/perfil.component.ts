import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from '../../services/usuario.service';
import { Usuario } from '../../models/usuario.model';
import { Cargo } from '../../models/cargo.model';
import { CargoService } from '../../services/cargo.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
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
    private router: Router
  ) {}

  ngOnInit(): void {    
    const usuarioActual = this.authService.getUsuarioActual();

    if (usuarioActual) {
      this.idUsuario = usuarioActual.id;
      this.usuarioService.obtenerUsuarioPorId(this.idUsuario).subscribe({
        next: (data) => (this.usuario = data),
        error: () => {
          console.error('Error al cargar los datos del usuario.');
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
        console.error('Error al cargar la lista de cargos disponibles.');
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
          console.log('Perfil actualizado correctamente.');
        },
        error: () => {
          console.error('Error al actualizar el perfil. Inténtalo de nuevo.');
        }
      });

    } else {
      // 🔹 MODO CREACIÓN
      const request$ = this.selectedFile
        ? this.usuarioService.crearUsuarioConImagen(this.usuario, this.selectedFile)
        : this.usuarioService.crearUsuario(this.usuario);

      request$.subscribe({
        next: () => {
          console.log('Usuario creado correctamente.');
          this.router.navigate(['/login']);
        },
        error: () => {
          console.error('Error al crear el usuario. Revisa los datos e inténtalo de nuevo.');
        }
      });
    }
  }

  eliminarCuenta() {
    if (this.idUsuario && confirm('¿Seguro que deseas eliminar tu cuenta? Esta acción es irreversible.')) {
      this.usuarioService.eliminarUsuario(this.idUsuario).subscribe({
        next: () => {
          console.log('Cuenta eliminada correctamente. Serás redirigido al login.');
          this.authService.logout();
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        },
        error: () => {
          console.error('Error al eliminar la cuenta. Contacta con soporte.');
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