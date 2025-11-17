import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, ElementRef, ViewChild, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tarea-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tarea-modal.component.html',
  styleUrls: ['./tarea-modal.component.css']
})
export class TareaModalComponent implements OnInit {
  @Input() isModalOpen: boolean = false;
  @Output() close = new EventEmitter<void>();

  @ViewChild('calendarContainer') calendarContainer!: ElementRef;
  @ViewChild('calendarLimiteContainer') calendarLimiteContainer!: ElementRef;

  @ViewChild('fileInput') fileInput!: ElementRef; // <-- Aquí está la corrección

  // Cambiar selectedFile a selectedFiles para almacenar múltiples archivos
  selectedFiles: File[] = [];

  // MODELO DE LA TAREA
  task: {
    id: number;
    nombreTarea: string;
    descripcion: string;
    estado: string;
    fechaAsignacion: string;
    fechaVencimiento: string;
    fechaLimite: Date | null;
    avanceEstudiante: string;
    comentariosTutor: string;
    prioridad: number;
    historialActualizaciones: string[];
    subtareas: string[];
    etiquetas: string[];
    tipoTarea: string;
    tiempoEstimado: number;
    estudianteId: number;
    tutorId: number;
    creadorId: number;
    proyectoId: number;
    imagenAvanceEstudiante?: string;
  } = {
    id: 0,
    nombreTarea: '',
    descripcion: '',
    estado: 'New task',
    fechaAsignacion: '',
    fechaVencimiento: '',
    fechaLimite: null,
    avanceEstudiante: '',
    comentariosTutor: '',
    prioridad: 0,
    historialActualizaciones: [],
    subtareas: [],
    etiquetas: [],
    tipoTarea: 'Operational',
    tiempoEstimado: 0,
    estudianteId: 0,
    tutorId: 0,
    creadorId: 0,
    proyectoId: 0,
    imagenAvanceEstudiante: '',
  };

  // TIPOS
  tipos = [
    { value: 'Operational', label: 'Operacional', colorClass: 'bg-blue-300' },
    { value: 'Technical', label: 'Técnico', colorClass: 'bg-blue-200' },
    { value: 'Strategic', label: 'Estratégico', colorClass: 'bg-green-300' },
    { value: 'Hiring', label: 'Contratación', colorClass: 'bg-green-200' },
    { value: 'Financial', label: 'Financiero', colorClass: 'bg-yellow-300' }
  ];

  tipoOpen: boolean = false;

  selectTipo(value: string) {
    this.task.tipoTarea = value;
    this.tipoOpen = false;
  }

  tipoLabel(value: string) {
    return this.tipos.find(x => x.value === value)?.label || value;
  }

  // ESTADOS
  estadoOpen: boolean = false;

  estados = [
    { value: 'New task', label: 'Nueva tarea' },
    { value: 'Scheduled', label: 'Programada' },
    { value: 'In Progress', label: 'En progreso' },
    { value: 'Completed', label: 'Completada' }
  ];

  estadoLabel(v: string) {
    return this.estados.find(e => e.value === v)?.label || v;
  }

  selectEstado(v: string) {
    this.task.estado = v;
    this.estadoOpen = false;
  }

  estadoIcon(v: string): string {
    switch (v) {
      case 'New task': return 'https://cdn-icons-png.flaticon.com/512/2985/2985150.png';
      case 'Scheduled': return 'https://cdn-icons-png.flaticon.com/512/747/747310.png';
      case 'In Progress': return 'https://cdn-icons-png.flaticon.com/512/3649/3649465.png';
      case 'Completed': return 'https://cdn-icons-png.flaticon.com/512/845/845646.png';
      default: return '';
    }
  }

  // CALENDARIO — PROGRAMAR ESTA TAREA PARA
  calendarOpen: boolean = false;
  selectedDate: Date | null = null;
  today = new Date();

  meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

  toggleCalendar() {
    this.calendarOpen = !this.calendarOpen;
    if (this.calendarOpen) {
      setTimeout(() => this.scrollToCurrentMonth(), 50);
    }
  }

  scrollToCurrentMonth() {
    if (!this.calendarContainer) return;
    const container = this.calendarContainer.nativeElement;
    const today = new Date();
    const label = `${this.meses[today.getMonth()]} ${today.getFullYear()}`;
    const el = container.querySelector(`h3[data-label="${label}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  get fechaProgramadaLabel(): string {
    if (!this.selectedDate) return "Hoy";

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const mañana = new Date();
    mañana.setDate(mañana.getDate() + 1);
    mañana.setHours(0, 0, 0, 0);

    const sel = new Date(this.selectedDate);
    sel.setHours(0, 0, 0, 0);

    if (sel.getTime() === hoy.getTime()) return "Hoy";
    if (sel.getTime() === mañana.getTime()) return "Mañana";

    return `${sel.getDate()} ${this.meses[sel.getMonth()]}`;
  }

  // FECHA LÍMITE — MISMA LÓGICA QUE PROGRAMAR
  fechaLimiteOpen: boolean = false;

  toggleFechaLimite() {
    this.fechaLimiteOpen = !this.fechaLimiteOpen;
    if (this.fechaLimiteOpen) {
      this.task.fechaLimite = new Date(); // Establecer la fecha de hoy como la fecha límite
    } else {
      this.task.fechaLimite = null; // Si se cierra, reseteamos la fecha límite
    }
  }

  toggleFechaLimiteCalendar() {
    this.fechaLimiteOpen = !this.fechaLimiteOpen;
    if (this.fechaLimiteOpen) {
      setTimeout(() => this.scrollToLimiteMonth(), 50);
    }
  }

  scrollToLimiteMonth() {
    if (!this.calendarLimiteContainer) return;
    const container = this.calendarLimiteContainer.nativeElement;
    const today = new Date();
    const label = `${this.meses[today.getMonth()]} ${today.getFullYear()}`;
    const el = container.querySelector(`h3[data-label="${label}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  get fechaLimiteLabel(): string {
    if (!this.task.fechaLimite) return "Sin fecha límite";

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const mañana = new Date();
    mañana.setDate(mañana.getDate() + 1);
    mañana.setHours(0, 0, 0, 0);

    const sel = new Date(this.task.fechaLimite);
    sel.setHours(0, 0, 0, 0);

    if (sel.getTime() === hoy.getTime()) return "Hoy";
    if (sel.getTime() === mañana.getTime()) return "Mañana";

    return `${sel.getDate()} ${this.meses[sel.getMonth()]}`;
  }

  // Método para seleccionar la fecha límite
  selectFechaLimite(date: Date) {
    if (this.isFutureDate(date)) {
      this.task.fechaLimite = date;
    } else {
      alert('No se puede seleccionar una fecha pasada.');
    }
  }

  // Método para verificar si la fecha es futura
  isFutureDate(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normaliza la fecha de hoy
    return date.getTime() > today.getTime();
  }

  // MÉTODOS FALTANTES:
  isPast(date: Date): boolean {
    const d = new Date(date); d.setHours(0, 0, 0, 0);
    const t = new Date(); t.setHours(0, 0, 0, 0);
    return d.getTime() < t.getTime();
  }

  isSelected(date: Date): boolean {
    return (
      this.selectedDate !== null &&
      new Date(date).toDateString() === new Date(this.selectedDate).toDateString()
    );
  }

  selectDate(date: Date) {
    if (!this.isPast(date)) {
      this.selectedDate = date;
      this.calendarOpen = false;
    }
  }

  isToday(date: Date): boolean {
    return new Date(date).toDateString() === new Date().toDateString();
  }

  // TIEMPO ESTIMADO
  tiempoDropdownOpen: boolean = false;
  maxHours = 10;
  tiemposLista: { label: string; min: number }[] = [];

  ngOnInit() {
    this.generarTiempos();
  }

  generarTiempos() {
    const lista: { label: string; min: number }[] = [];

    for (let min = 15; min <= this.maxHours * 60; min += 15) {
      if (min < 60) {
        lista.push({ label: `${min} min`, min });
      } else {
        const h = Math.floor(min / 60);
        const m = min % 60;

        if (m === 0)
          lista.push({ label: `${h} hora${h > 1 ? 's' : ''}`, min });
        else
          lista.push({
            label: `${h}:${m.toString().padStart(2, '0')} horas`,
            min
          });
      }
    }

    this.tiemposLista = lista;
  }

  toggleTiempoDropdown() {
    this.tiempoDropdownOpen = !this.tiempoDropdownOpen;
  }

  selectTiempo(item: { label: string; min: number }) {
    this.task.tiempoEstimado = item.min;
    this.tiempoDropdownOpen = false;
  }

  get tiempoLabel(): string {
    return this.task.tiempoEstimado === 0
      ? "0h"
      : this.formatTiempo(this.task.tiempoEstimado);
  }

  formatTiempo(min: number): string {
    const h = Math.floor(min / 60);
    const m = min % 60;

    if (h > 0 && m > 0) return `${h}:${m.toString().padStart(2, '0')}h`;
    if (h > 0) return `${h}h`;
    return `${m} min`;
  }

  // ACCIONES
  onAddSubtask() { console.log('Agregar sub-tarea'); }
  onAttachFile() { console.log('Adjuntar archivo'); }
  onAddLabel() { console.log('Agregar etiqueta'); }

  closeModal() {
    this.close.emit();
  }

  onSubmit() {
    console.log('Tarea creada:', this.task);
    this.closeModal();
  }

  // Método para cerrar el modal al hacer clic fuera de él
  closeOnClickOutside(event: MouseEvent) {
    const modal = event.target as HTMLElement;
    if (modal && modal.classList.contains('bg-black/40')) {
      this.close.emit(); // Cierra el modal
    }
  }

  // Prevenir que el clic en el modal cierre el modal
  stopPropagation(event: MouseEvent) {
    event.stopPropagation(); // Detiene la propagación del clic hacia el contenedor del modal
  }

  // Método getMonthsList() añadido
  getMonthsList() {
    const meses = [];
    const hoy = new Date();
    const start = new Date(hoy.getFullYear() - 1, 0, 1); // Comienza un año antes
    const end = new Date(hoy.getFullYear(), 11, 31); // Fin del año actual

    let current = new Date(start);

    // Genera una lista de meses con los días del mes
    while (current <= end) {
      const year = current.getFullYear();
      const month = current.getMonth();
      const label = `${this.meses[month]} ${year}`; // Formato de mes y año

      const days = [];
      let d = new Date(year, month, 1); // Primer día del mes
      const last = new Date(year, month + 1, 0); // Último día del mes

      // Generar todos los días de ese mes
      while (d <= last) {
        days.push({ num: d.getDate(), date: new Date(d) });
        d.setDate(d.getDate() + 1);
      }

      meses.push({ label, days });
      current.setMonth(current.getMonth() + 1); // Avanza al siguiente mes
    }

    return meses;
  }

  isFechaLimite(date: Date): boolean {
    return this.task.fechaLimite !== null && new Date(this.task.fechaLimite).toDateString() === date.toDateString();
  }

  // Método para manejar la selección de archivo
  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input?.files?.length) {
      // Obtener el archivo
      const newFile = input.files[0];
      // Validar tipo de archivo
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png'];

      if (validTypes.includes(newFile.type)) {
        this.selectedFiles.push(newFile);  // Agregar archivo a la lista de archivos seleccionados
        console.log('Archivo seleccionado:', newFile);
      } else {
        alert('Por favor, selecciona un archivo válido (.pdf, .doc, .docx, .jpg, .jpeg, .png)');
      }
    }
  }

  // Eliminar archivo de la lista de archivos seleccionados
  removeFile(file: File): void {
    const index = this.selectedFiles.indexOf(file);
    if (index !== -1) {
      this.selectedFiles.splice(index, 1);  // Eliminar archivo de la lista
    }
  }
   // Método para abrir el input de archivo
  openFileInput() {
    this.fileInput.nativeElement.click(); // Usamos nativeElement para acceder al método click
  }

  // Obtener icono del archivo basado en su tipo
  getFileIcon(file: File): string {
    const fileType = file.type;
    switch (fileType) {
      case 'application/pdf': return 'pdf';
      case 'application/msword': return 'doc';
      case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': return 'docx';
      case 'image/jpeg': return 'jpg';
      case 'image/png': return 'png';
      default: return 'file';
    }
  }
}





















