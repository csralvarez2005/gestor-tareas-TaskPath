import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProyectoService } from '../../services/proyecto.service';
import { Proyecto } from '../../models/proyecto-dto.model';
import { Router } from '@angular/router';  // Para redirigir al formulario de actualización

@Component({
  selector: 'app-listar-proyecto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listar-proyecto.component.html',
  styleUrls: ['./listar-proyecto.component.css']
})
export class ListarProyectoComponent implements OnInit {

  proyectos: Proyecto[] = [];
  cargando = false;
  mensaje = '';

  constructor(private proyectoService: ProyectoService, private router: Router) {}

  ngOnInit(): void {
    this.cargarProyectos();
  }

  cargarProyectos(): void {
    this.cargando = true;
    this.proyectoService.listarProyectos().subscribe({
      next: (data) => {
        this.proyectos = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar proyectos', err);
        this.mensaje = '❌ Error al cargar proyectos';
        this.cargando = false;
      }
    });
  }

  // Método para redirigir al formulario de edición con el ID del proyecto
   // Método para redirigir al formulario de edición con el ID del proyecto
  editarProyecto(id: number | undefined): void {
    if (id) {  // Asegurarse de que `id` no sea undefined
      this.router.navigate([`/proyectos/editar/${id}`]);
    } else {
      console.error('ID del proyecto no válido');
    }
  }
}
