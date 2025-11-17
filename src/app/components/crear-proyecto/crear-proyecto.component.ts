import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProyectoService } from '../../services/proyecto.service';
import { Proyecto } from '../../models/proyecto-dto.model';
import { AuthService } from '../../services/auth.service';
import { AuthResponse } from '../../models/auth-response.model';
import { Usuario } from '../../models/usuario.model';
import { EstudianteSimple } from '../../models/EstudianteSimple'; 
import { AlertService } from '../../services/alert.service';  
import Swal from 'sweetalert2';  
import { ActivatedRoute, Router } from '@angular/router';  // Router incluido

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
    creadorId: 0,
    programaId: null,
  };

  usuario?: AuthResponse;
  inicialUsuario = '';

  estudiantes: EstudianteSimple[] = []; 
  tutores: Usuario[] = [];        
  programas: any[] = [];

  cargando = false;
  mensaje = '';
  modoEdicion = false;

  constructor(
    private proyectoService: ProyectoService,
    private authService: AuthService,
    private alertService: AlertService,
    private route: ActivatedRoute,
    private router: Router  // Router agregado
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuarioActual();
    if (this.usuario) {
      this.proyecto.creadorId = this.usuario.id; 
      this.inicialUsuario = this.usuario.nombre.charAt(0).toUpperCase();
    }

    this.cargarListas();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.modoEdicion = true;
      this.cargarProyecto(id);
    }
  }

  cargarListas(): void {
    this.proyectoService.listarProgramas().subscribe({
      next: (data) => this.programas = data,
      error: (err) => console.error('Error cargando programas', err),
    });

    this.proyectoService.listarEstudiantes().subscribe({
      next: (data: EstudianteSimple[]) => this.estudiantes = data,
      error: (err) => console.error('Error cargando estudiantes', err),
    });

    this.proyectoService.listarTutores().subscribe({
      next: (data) => this.tutores = data,
      error: (err) => console.error('Error cargando tutores', err),
    });
  }

  cargarProyecto(id: string): void {
    this.proyectoService.obtenerProyecto(+id).subscribe({
      next: (data) => this.proyecto = data,
      error: (err) => console.error('Error cargando el proyecto', err)
    });
  }

  onProgramaSeleccionado(programaId: number | null): void {
    if (programaId === null) return;
    this.estudiantes = this.estudiantes.filter(est => est.programa.id === programaId);
  }

  guardar(): void {
    if (
      !this.proyecto.titulo ||
      !this.proyecto.fechaInicio ||
      this.proyecto.estudianteId === null ||
      this.proyecto.tutorId === null ||
      this.proyecto.programaId === null
    ) {
      this.mensaje = '⚠️ Debes completar todos los campos obligatorios';
      Swal.fire({
        title: 'Atención',
        text: this.mensaje,
        icon: 'warning',
        confirmButtonText: 'OK',
      });
      return;
    }

    this.cargando = true;
    this.mensaje = '';

    Swal.fire({
      title: 'Procesando...',
      text: 'Por favor espere mientras se guarda la información',
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading()
    });

    const fechaInicioFormatted = new Date(this.proyecto.fechaInicio).toISOString().split('T')[0];
    const fechaFinFormatted = this.proyecto.fechaFin ? new Date(this.proyecto.fechaFin).toISOString().split('T')[0] : null;

    const dto: Proyecto = {
      titulo: this.proyecto.titulo.trim(),
      descripcion: this.proyecto.descripcion?.trim() || '',
      fechaInicio: fechaInicioFormatted,
      fechaFin: fechaFinFormatted,
      estudianteId: Number(this.proyecto.estudianteId),
      tutorId: Number(this.proyecto.tutorId),
      creadorId: this.proyecto.creadorId,
      programaId: this.proyecto.programaId !== null ? Number(this.proyecto.programaId) : null,
    };

    if (this.modoEdicion) {
      if (this.proyecto.id !== undefined && this.proyecto.id !== null) {
        this.proyectoService.actualizarProyecto(this.proyecto.id, dto).subscribe({
          next: () => {
            this.mensaje = '✅ Proyecto actualizado exitosamente';
            this.cargando = false;

            Swal.fire({
              title: 'Éxito',
              text: '¡Proyecto actualizado con éxito!',
              icon: 'success',
              timer: 3000,
              showConfirmButton: false
            });

            this.cerrar.emit();

            // 🔵 REDIRECCIÓN AUTOMÁTICA AL LISTADO
            this.router.navigate(['/proyectos']);
          },
          error: (err) => {
            this.mensaje = '❌ Error al actualizar el proyecto';
            console.error(err);
            this.cargando = false;

            Swal.fire({
              title: 'Error',
              text: 'No se pudo actualizar el proyecto. Intenta nuevamente.',
              icon: 'error',
              timer: 4000,
              showConfirmButton: false
            });
          }
        });
      }
    } else {
      this.proyectoService.crearProyecto(dto).subscribe({
        next: () => {
          this.mensaje = '✅ Proyecto creado exitosamente';
          this.cargando = false;

          Swal.fire({
            title: 'Éxito',
            text: '¡Proyecto creado con éxito!',
            icon: 'success',
            timer: 3000,
            showConfirmButton: false
          });

          this.proyecto = {
            titulo: '',
            descripcion: '',
            fechaInicio: '',
            fechaFin: '',
            estudianteId: 0,
            tutorId: 0,
            creadorId: 0,
            programaId: null,
          };

          this.cerrar.emit();
        },
        error: (err) => {
          this.mensaje = '❌ Error al crear el proyecto';
          console.error(err);
          this.cargando = false;

          Swal.fire({
            title: 'Error',
            text: 'No se pudo crear el proyecto. Intenta nuevamente.',
            icon: 'error',
            timer: 4000,
            showConfirmButton: false
          });
        }
      });
    }
  }

  cerrarModal(): void {
    this.cerrar.emit();
  }
}













