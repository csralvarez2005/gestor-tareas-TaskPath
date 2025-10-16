import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstudianteService } from '../../services/estudiante.service';
import { Estudiante } from '../../models/estudiante.model';
import { FileExtensionPipe } from '../../shared/pipes/file-extension.pipe';

@Component({
  selector: 'app-estudiante-list',
  standalone: true,
  imports: [CommonModule,FileExtensionPipe],
  templateUrl: './estudiante-list.component.html',
  styleUrls: ['./estudiante-list.component.css']
})
export class EstudianteListComponent implements OnInit {

  estudiantes: Estudiante[] = [];
  cargando = true;
  vista: 'tabla' | 'cards' = 'tabla'; // 👈 control de vista

  constructor(private estudianteService: EstudianteService) {}

  ngOnInit(): void {
    this.listarEstudiantes();
  }

  listarEstudiantes(): void {
    this.estudianteService.listar().subscribe({
      next: (data) => {
        this.estudiantes = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al listar estudiantes', err);
        this.cargando = false;
      }
    });
  }

  // 👇 Agrupar estudiantes por programa
  get estudiantesPorPrograma() {
    const grupos: { [programa: string]: Estudiante[] } = {};
    this.estudiantes.forEach(est => {
      if (!grupos[est.programaAcademico]) {
        grupos[est.programaAcademico] = [];
      }
      grupos[est.programaAcademico].push(est);
    });
    return grupos;
  }

  cambiarVista(v: 'tabla' | 'cards') {
    this.vista = v;
  }
}

