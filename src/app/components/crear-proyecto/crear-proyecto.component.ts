import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProyectoService } from '../../services/proyecto.service';
import { Proyecto } from '../../models/proyecto-dto.model';
import { AuthService } from '../../services/auth.service';
import { AuthResponse } from '../../models/auth-response.model';
import { Usuario } from '../../models/usuario.model';
import { EstudianteSimple } from '../../models/EstudianteSimple'; 
import { AlertService } from '../../services/alert.service';  // Importamos el AlertService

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

  constructor(
    private proyectoService: ProyectoService,
    private authService: AuthService,
    private alertService: AlertService  // Inyectamos el servicio de alertas
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuarioActual();
    if (this.usuario) {
      this.proyecto.creadorId = this.usuario.id; 
      this.inicialUsuario = this.usuario.nombre.charAt(0).toUpperCase();
    }

    this.cargarListas();
  }

  cargarListas(): void {
    // Cargar los programas activos desde el endpoint correcto
    this.proyectoService.listarProgramas().subscribe({
      next: (data) => {
        this.programas = data;
      },
      error: (err) => console.error('Error cargando programas', err),
    });

    // Cargar los estudiantes
    this.proyectoService.listarEstudiantes().subscribe({
      next: (data: EstudianteSimple[]) => {
        this.estudiantes = data;
      },
      error: (err) => console.error('Error cargando estudiantes', err),
    });

    // Cargar los tutores
    this.proyectoService.listarTutores().subscribe({
      next: (data) => this.tutores = data,
      error: (err) => console.error('Error cargando tutores', err),
    });
  }

  // Función para manejar la selección del programa
  onProgramaSeleccionado(programaId: number | null): void {
    if (programaId === null) {
      console.warn("Programa seleccionado es null, no se puede filtrar estudiantes.");
      return;
    }
    console.log("Programa seleccionado:", programaId);
    this.estudiantes = this.estudiantes.filter(
      est => est.programa.id === programaId
    );
    console.log("Estudiantes filtrados:", this.estudiantes);
  }

  // Crear el proyecto con la información proporcionada
crear(): void {
  // Verificar que todos los campos obligatorios están llenos
  if (
    !this.proyecto.titulo || 
    !this.proyecto.fechaInicio || 
    this.proyecto.estudianteId === null || 
    this.proyecto.tutorId === null || 
    this.proyecto.programaId === null
  ) {
    this.mensaje = '⚠️ Debes completar todos los campos obligatorios';
    console.log("Campos del proyecto:", this.proyecto);
    this.alertService.warning(this.mensaje);  // Mostrar advertencia si falta algún campo
    return;
  }

  this.cargando = true;
  this.mensaje = '';

  // Mostrar alerta de "espera" mientras se procesa la creación
  this.alertService.info('Por favor espere, estamos procesando su solicitud...');

  // Formatear fechas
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

  this.proyectoService.crearProyecto(dto).subscribe({
    next: () => {
      this.mensaje = '✅ Proyecto creado exitosamente';
      this.cargando = false;
      
      // Mostrar mensaje de éxito
      this.alertService.success('Proyecto creado exitosamente');
      
      // Reiniciar el formulario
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

      // Limpiar los campos
      this.cerrar.emit();
    },
    error: (err) => {
      this.mensaje = '❌ Error al crear el proyecto';
      console.error(err);
      this.cargando = false;
      
      // Mostrar mensaje de error
      this.alertService.error('Error al crear el proyecto. Por favor, inténtelo nuevamente.');
    }
  });
}
}











