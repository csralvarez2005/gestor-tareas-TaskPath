import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { CrearProyectoComponent } from '../../components/crear-proyecto/crear-proyecto.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    CrearProyectoComponent
  ]
})
export class SidebarComponent {
  mostrarMenu = false;
  mostrarModalCrearProyecto = false;

  @ViewChild('menuRef') menuRef!: ElementRef;

  @HostListener('document:click', ['$event'])
  cerrarSiClickAfuera(event: MouseEvent) {
    if (!this.mostrarMenu) return;

    const clickedInside = this.menuRef?.nativeElement.contains(event.target);
    if (!clickedInside) {
      this.mostrarMenu = false;
    }
  }

  toggleMenu(event: MouseEvent) {
    event.stopPropagation();
    this.mostrarMenu = !this.mostrarMenu;
  }

  abrirModalCrearProyecto() {
    this.mostrarMenu = false;
    this.mostrarModalCrearProyecto = true;
  }

  cerrarModalCrearProyecto() {
    this.mostrarModalCrearProyecto = false;
  }
}
