import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstudianteService } from '../../services/estudiante.service';
import { Estudiante } from '../../models/estudiante.model';
import { FileExtensionPipe } from '../../shared/pipes/file-extension.pipe';
// ✅ Importar Pipe

@Component({
  selector: 'app-estudiante-list',
  standalone: true,
  imports: [CommonModule, FileExtensionPipe], // ✅ Registrar Pipe aquí
  templateUrl: './estudiante-list.component.html',
  styleUrls: ['./estudiante-list.component.css']
})
export class EstudianteListComponent implements OnInit {

  estudiantes: Estudiante[] = [];
  estudiantesPorPrograma: { [programa: string]: Estudiante[] } = {};
  cargando = false;

  // ✅ Vista actual (tabla o cards)
  vista: 'tabla' | 'cards' = 'tabla';

  // 🔹 PAGINACIÓN
  page = 0;
  size = 5;
  totalPages = 0;

  constructor(private estudianteService: EstudianteService) {}

  ngOnInit(): void {
    this.cargarEstudiantes();
  }

  cargarEstudiantes(): void {
    this.cargando = true;

    this.estudianteService.listar(this.page, this.size).subscribe({
      next: (response) => {

        this.estudiantes = response.content;
        this.totalPages = response.totalPages;

        this.agruparPorPrograma();
        this.cargando = false;
      },
      error: () => this.cargando = false
    });
  }

  private agruparPorPrograma(): void {
    this.estudiantesPorPrograma = {};

    this.estudiantes.forEach(est => {
      const programa = est.programa?.nombre || 'Sin programa';
      if (!this.estudiantesPorPrograma[programa]) {
        this.estudiantesPorPrograma[programa] = [];
      }
      this.estudiantesPorPrograma[programa].push(est);
    });
  }

  // ✅ Cambiar Vista
  cambiarVista(tipo: 'tabla' | 'cards') {
    this.vista = tipo;
  }

  // ✅ Paginación
  siguientePagina(): void {
    if (this.page < this.totalPages - 1) {
      this.page++;
      this.cargarEstudiantes();
    }
  }

  anteriorPagina(): void {
    if (this.page > 0) {
      this.page--;
      this.cargarEstudiantes();
    }
  }

  goToPage(i: number): void {
    this.page = i;
    this.cargarEstudiantes();
  }

  irPrimeraPagina(): void {
    this.page = 0;
    this.cargarEstudiantes();
  }

  irUltimaPagina(): void {
    this.page = this.totalPages - 1;
    this.cargarEstudiantes();
  }
}




