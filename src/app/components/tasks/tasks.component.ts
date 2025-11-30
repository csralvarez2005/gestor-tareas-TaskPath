import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TopbarComponent } from '../topbar/topbar.component';


@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, TopbarComponent],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent {

  isModalOpen = false;
  tareaSeleccionada: any = null;

  // 👉 Recibido desde Topbar
  openModal() {
    this.tareaSeleccionada = null;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  onGuardado(tarea: any) {
    console.log('Tarea guardada en tasks:', tarea);
    this.isModalOpen = false;
  }
}