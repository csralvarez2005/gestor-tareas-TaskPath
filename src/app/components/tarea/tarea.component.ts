import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Tarea } from '../../models/tarea.model';
import { TareaService } from '../../services/TareaService';
import { ProyectoService } from '../../services/proyecto.service'; // ✅ Importamos el servicio Proyecto
import { Proyecto } from '../../models/proyecto-dto.model';

@Component({
  selector: 'app-tarea',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './tarea.component.html',
  styleUrls: ['./tarea.component.css']
})
export class TareaComponent implements OnInit {

  tareas: Tarea[] = [];
  proyectos: Proyecto[] = [];   // ✅ Lista de proyectos
  cargando = true;

  tareaNueva: Tarea = {
    nombreTarea: '',
    descripcion: '',
    estado: '',
    fechaAsignacion: '',
    fechaVencimiento: '',
    avanceEstudiante: '',
    comentariosTutor: '',
    prioridad: 1,
    historialActualizaciones: [],
    etiquetas: [],
    tipoTarea: '',
    tiempoEstimado: 0,
    estudianteId: 0,
    tutorId: 0,
    creadorId: 0,
    proyectoId: 0,
    imagenAvanceEstudiante: null
  };

  constructor(
    private tareaService: TareaService,
    private proyectoService: ProyectoService   // ✅ Inyectamos ProyectoService
  ) {}

ngOnInit(): void {
  // 🔹 Cargar proyectos
  this.proyectoService.listarProyectos().subscribe({
    next: (data) => {
      this.proyectos = data;
      if (data.length > 0 && data[0].id !== undefined) {
        this.tareaNueva.proyectoId = data[0].id; // ✅ Asignación segura
      }
    },
    error: (err) => console.error('Error al cargar proyectos', err)
  });

  // 🔹 Cargar tareas
  this.tareaService.obtenerTodas().subscribe({
    next: (data) => {
      this.tareas = data;
      this.cargando = false;
    },
    error: (err) => {
      console.error('Error al cargar tareas', err);
      this.cargando = false;
    }
  });
}

  crearTarea(): void {
    this.tareaService.crearTarea(this.tareaNueva).subscribe({
      next: (tarea) => {
        this.tareas.push(tarea);
        this.tareaNueva = {
          nombreTarea: '',
          descripcion: '',
          estado: '',
          fechaAsignacion: '',
          fechaVencimiento: '',
          avanceEstudiante: '',
          comentariosTutor: '',
          prioridad: 1,
          historialActualizaciones: [],
          etiquetas: [],
          tipoTarea: '',
          tiempoEstimado: 0,
          estudianteId: 0,
          tutorId: 0,
          creadorId: 0,
          proyectoId: 0,
          imagenAvanceEstudiante: null
        };
      },
      error: (err) => console.error('Error al crear tarea', err)
    });
  }

  eliminarTarea(id: number): void {
    this.tareaService.eliminarTarea(id).subscribe(() => {
      this.tareas = this.tareas.filter(t => t.id !== id);
    });
  }
  getProyectoTitulo(id: number): string {
  const proyecto = this.proyectos.find(p => p.id === id);
  return proyecto ? proyecto.titulo : 'No hay proyecto seleccionado';
}
}
