import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // ✅ Necesario para *ngFor y *ngIf
import { EstudianteService } from '../../services/estudiante.service';
import { ProgramaService } from '../../services/programa.service';
import { Estudiante } from '../../models/estudiante.model';

@Component({
  selector: 'app-estudiante-form',
  standalone: true, // ✅ Hacemos el componente standalone
  imports: [CommonModule, ReactiveFormsModule], // ✅ Importamos lo necesario
  templateUrl: './estudiante-form.component.html',
  styleUrls: ['./estudiante-form.component.css']
})
export class EstudianteFormComponent implements OnInit {

  form!: FormGroup;
  cargando: boolean = false;

  programas: any[] = [];

  imagenSeleccionada?: File;
  curriculoSeleccionado?: File;

  constructor(
    private fb: FormBuilder,
    private estudianteService: EstudianteService,
    private programaService: ProgramaService
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      tipoDocumento: ['', Validators.required],
      documento: ['', Validators.required],
      nombre: ['', Validators.required],
      programaId: [null, Validators.required], // ✅ Se asegura que el usuario seleccione programa
      semestre: [1, Validators.required],
      celular: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      sexo: ['', Validators.required]
    });

    this.cargarProgramas();
  }

  cargarProgramas(): void {
    this.programaService.listarProgramas().subscribe((data: any[]) => {
      this.programas = data;
      console.log("📚 Programas cargados:", this.programas);
    });
  }

  onProgramaChange(event: any): void {
    console.log("✅ Programa seleccionado:", this.form.value.programaId);
  }

  onImagenSelected(event: any): void {
    this.imagenSeleccionada = event.target.files[0];
  }

  onCurriculoSelected(event: any): void {
    this.curriculoSeleccionado = event.target.files[0];
  }

  guardar(): void {
    console.log('📌 Datos del formulario antes de enviar:', this.form.value);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando = true;

    const programaId = this.form.value.programaId;

    const estudianteData: Estudiante = {
      ...this.form.value,
      programa: programaId ? { id: programaId } : null
    };

    console.log("✅ Estudiante enviado al backend:", estudianteData);

    this.estudianteService.crear(estudianteData, this.imagenSeleccionada, this.curriculoSeleccionado)
      .subscribe({
        next: () => {
          this.cargando = false;
          alert('✅ Estudiante creado correctamente');
          this.form.reset();
          this.imagenSeleccionada = undefined;
          this.curriculoSeleccionado = undefined;
        },
        error: (err) => {
          console.error('❌ Error al crear estudiante:', err);
          this.cargando = false;
        }
      });
  }
}







