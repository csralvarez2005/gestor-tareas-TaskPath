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
  imports: [CommonModule, FormsModule],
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
    cargo: null   // 👈 ahora en singular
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
      // 👉 Modo edición
      this.idUsuario = usuarioActual.id;

      this.usuarioService.obtenerUsuarioPorId(this.idUsuario).subscribe({
        next: (data) => (this.usuario = data),
        error: (err) => console.error('Error cargando usuario', err)
      });
    } else {
      // 👉 Modo creación (no redirigir al login)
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

    // Cargar lista de cargos
    this.cargoService.getAll().subscribe({
      next: (data) => (this.cargosDisponibles = data),
      error: (err) => console.error('Error cargando cargos', err)
    });
  }

  // 🔹 Guardar cambios (edición o creación)
  guardarCambios() {
    if (!this.usuario) return;

    // Asignar el cargo seleccionado (o null si no hay)
    this.usuario.cargo = this.cargoSeleccionado ?? null;

    if (this.idUsuario) {
      // 👉 Modo edición
      this.usuarioService.actualizarUsuario(this.idUsuario, this.usuario).subscribe({
        next: (data) => {
          this.usuario = data;
          this.editarCorreo = false;
          alert('Perfil actualizado correctamente ✅');
        },
        error: (err) => console.error('Error actualizando usuario', err)
      });
    } else {
      // 👉 Modo creación
      const request$ = this.selectedFile
        ? this.usuarioService.crearUsuarioConImagen(this.usuario, this.selectedFile)
        : this.usuarioService.crearUsuario(this.usuario);

      request$.subscribe({
        next: () => {
          alert('Usuario creado correctamente ✅');
          this.router.navigate(['/login']);
        },
        error: (err) => console.error('Error creando usuario', err)
      });
    }
  }

  // 🔹 Eliminar cuenta
  eliminarCuenta() {
    if (this.idUsuario && confirm('¿Seguro que deseas eliminar tu cuenta? Esta acción es irreversible.')) {
      this.usuarioService.eliminarUsuario(this.idUsuario).subscribe({
        next: () => {
          alert('Cuenta eliminada ❌');
          this.authService.logout(); // 🔹 limpiar sesión
          this.router.navigate(['/login']);
        },
        error: (err) => console.error('Error eliminando usuario', err)
      });
    }
  }

  // 🔹 Inicial del avatar
  get inicialUsuario(): string {
    return this.usuario?.nombre ? this.usuario.nombre.charAt(0).toUpperCase() : 'U';
  }

  // 🔹 Selección de archivo (preview + guardar en selectedFile)
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.usuario.imagen = reader.result as string; // preview
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  // 🔹 Habilitar edición de correo
  habilitarEdicionCorreo() {
    this.editarCorreo = true;
  }
}

