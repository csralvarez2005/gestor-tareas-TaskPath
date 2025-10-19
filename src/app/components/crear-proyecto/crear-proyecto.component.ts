import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProyectoService } from '../../services/proyecto.service';
import { Proyecto } from '../../models/proyecto-dto.model';
import { AuthService } from '../../services/auth.service';
import { AuthResponse } from '../../models/auth-response.model';
import { Usuario } from '../../models/usuario.model';
import { Estudiante } from '../../models/estudiante.model'; // 👈 tipado correcto

@Component({
  selector: 'app-crear-proyecto',
  standalone: true,
  templateUrl: './crear-proyecto.component.html',
  styleUrls: ['./crear-proyecto.component.css'],
  imports: [CommonModule, FormsModule]
})
export class CrearProyectoComponent implements OnInit {
  @Output() cerrar = new EventEmitter<void>();

  proyecto: Proyecto = {
    titulo: '',
    descripcion: '',
    fechaInicio: '',
    fechaFin: '',
    estudianteId: 0,
    tutorId: 0,
    creadorId: 0
  };

  usuario?: AuthResponse;
  inicialUsuario = '';

  estudiantes: Estudiante[] = []; // 👈 tipado correcto
  tutores: Usuario[] = [];        // 👈 tipado correcto

  cargando = false;
  mensaje = '';

  constructor(
    private proyectoService: ProyectoService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // 🔹 Obtener usuario autenticado
    this.usuario = this.authService.getUsuarioActual();
    if (this.usuario) {
      this.proyecto.creadorId = this.usuario.id; // asignar automáticamente
      this.inicialUsuario = this.usuario.nombre.charAt(0).toUpperCase();
    }

    this.cargarListas();
  }

  cargarListas(): void {
    // 🔹 Estudiantes (endpoint /estudiantes)
    this.proyectoService.listarEstudiantes().subscribe({
      next: (data) => this.estudiantes = data,
      error: (err) => console.error('Error cargando estudiantes', err)
    });

    // 🔹 Tutores (endpoint /proyectos/tutores)
    this.proyectoService.listarTutores().subscribe({
      next: (data) => this.tutores = data,
      error: (err) => console.error('Error cargando tutores', err)
    });
  }

  crear(): void {
    this.cargando = true;
    this.mensaje = '';

    this.proyectoService.crearProyecto(this.proyecto).subscribe({
      next: () => {
        this.mensaje = '✅ Proyecto creado exitosamente';
        this.cargando = false;
        this.cerrar.emit();
      },
      error: (err) => {
        this.mensaje = '❌ Error al crear el proyecto';
        console.error(err);
        this.cargando = false;
      }
    });
  }
}
