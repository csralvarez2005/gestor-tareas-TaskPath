import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TareaModalComponent } from '../tarea-modal/tarea-modal.component';  // Importa el componente modal

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TareaModalComponent,CommonModule],  // Asegúrate de agregarlo en el array 'imports'
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent {
  isModalOpen = false;  // Variable para controlar si el modal está abierto

  // Método para abrir el modal
  openModal() {
    this.isModalOpen = true;
  }

  // Método para cerrar el modal
  closeModal() {
    this.isModalOpen = false;
  }
}