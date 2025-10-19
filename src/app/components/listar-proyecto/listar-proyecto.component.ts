import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProyectoService } from '../../services/proyecto.service';
import { Proyecto } from '../../models/proyecto-dto.model';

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

  constructor(private proyectoService: ProyectoService) {}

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
}
