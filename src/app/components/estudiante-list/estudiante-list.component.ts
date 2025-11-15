import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstudianteService } from '../../services/estudiante.service';
import { Estudiante } from '../../models/estudiante.model';
import { FileExtensionPipe } from '../../shared/pipes/file-extension.pipe';

@Component({
  selector: 'app-estudiante-list',
  standalone: true,
  imports: [CommonModule, FileExtensionPipe],
  templateUrl: './estudiante-list.component.html',
  styleUrls: ['./estudiante-list.component.css']
})
export class EstudianteListComponent implements OnInit {

  estudiantes: Estudiante[] = [];
  estudiantesPorPrograma: { [programa: string]: Estudiante[] } = {};
  cargando = false;
  vista: 'tabla' | 'cards' = 'tabla';
  page = 0;
  size = 5;
  totalPages = 0;
  totalElements = 0; // ✅ Total real de registros
  pageSizes = [5, 10, 25, 50]; // ✅ Opciones de tamaño de página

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
        this.totalElements = response.totalElements; // ✅ Total de registros reales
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

  // ✅ Cambiar vista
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
    if (typeof i === 'number') {
      this.page = i;
      this.cargarEstudiantes();
    }
  }

  irPrimeraPagina(): void {
    this.page = 0;
    this.cargarEstudiantes();
  }

  irUltimaPagina(): void {
    this.page = this.totalPages - 1;
    this.cargarEstudiantes();
  }

  // ✅ Cambiar tamaño de página
  cambiarTamanioPagina(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.size = +selectElement.value;
    this.page = 0;
    this.cargarEstudiantes();
  }

  // ✅ Paginador con "..."
  get visiblePages(): (number | string)[] {
    const total = this.totalPages;
    const current = this.page;
    const delta = 2;
    const range: (number | string)[] = [];
    const rangeWithDots: (number | string)[] = [];

    for (let i = 0; i < total; i++) {
      if (i === 0 || i === total - 1 || (i >= current - delta && i <= current + delta)) {
        range.push(i);
      }
    }

    let prev: number | undefined;
    for (const i of range) {
      if (prev !== undefined) {
        if (i as number - prev === 2) {
          rangeWithDots.push((prev as number) + 1);
        } else if ((i as number) - prev > 2) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      prev = i as number;
    }

    return rangeWithDots;
  }
}



