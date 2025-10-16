import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EstudianteService } from '../../services/estudiante.service';
import { Estudiante } from '../../models/estudiante.model';

@Component({
  selector: 'app-estudiante-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './estudiante-form.component.html',
  styleUrls: ['./estudiante-form.component.css']
})
export class EstudianteFormComponent implements OnInit {

  form!: FormGroup;
  cargando = false;
  imagenSeleccionada?: File;
  curriculoSeleccionado?: File;

  constructor(
    private fb: FormBuilder,
    private estudianteService: EstudianteService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      documento: ['', [Validators.required]],
      tipoDocumento: ['', [Validators.required]],
      sexo: ['', [Validators.required]],
      programaAcademico: ['', [Validators.required]],
      semestre: ['', [Validators.required, Validators.min(1)]],
      celular: ['', [Validators.required]],
      correo: ['', [Validators.required, Validators.email]]
      // imagen y curriculo no van en el form, se manejan como archivos aparte
    });
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando = true;
    const estudianteData: Estudiante = this.form.value;

    this.estudianteService.crear(estudianteData, this.imagenSeleccionada, this.curriculoSeleccionado).subscribe({
      next: () => {
        this.cargando = false;
        alert('Estudiante creado correctamente');
        this.form.reset();
        this.imagenSeleccionada = undefined;
        this.curriculoSeleccionado = undefined;
      },
      error: (err) => {
        console.error(err);
        this.cargando = false;
      }
    });
  }

  onImagenSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.imagenSeleccionada = input.files[0];
      console.log('Imagen seleccionada:', this.imagenSeleccionada);
    }
  }

  onCurriculoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.curriculoSeleccionado = input.files[0];
      console.log('Currículo seleccionado:', this.curriculoSeleccionado);
    }
  }
}

