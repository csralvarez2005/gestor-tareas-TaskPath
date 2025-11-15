import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { EstudianteService } from '../../services/estudiante.service';
import { ProgramaService } from '../../services/programa.service';
import { Estudiante } from '../../models/estudiante.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-estudiante-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './estudiante-form.component.html',
  styleUrls: ['./estudiante-form.component.css']
})
export class EstudianteFormComponent implements OnInit {

  form!: FormGroup;
  editando = false;
  id?: number;

  programas: any[] = [];
  imagenSeleccionada?: File;
  curriculoSeleccionado?: File;
  pasoActual: number = 1;
  totalPasos = 4;

  constructor(
    private fb: FormBuilder,
    private estudianteService: EstudianteService,
    private programaService: ProgramaService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      // 🔹 Paso 1 - Personal
      nombre: ['', Validators.required],
      tipoDocumento: ['', Validators.required],
      documento: ['', Validators.required],
      sexo: ['', Validators.required],
      lugarNacimiento: [''],
      fechaNacimiento: [''],
      estadoCivil: [''],
      numeroHijos: [0],

      // 🔹 Paso 2 - Contacto
      correo: ['', [Validators.required, Validators.email]],
      celular: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      direccion: [''],
      barrio: [''],

      // 🔹 Paso 3 - Académica
      semestre: [1, Validators.required],
      programaId: [null, Validators.required],
      nivelEducativo: [''],
      colegio: [''],
      estudiosSuperiores: [''],
      tituloObtenido: [''],

      // 🔹 Paso 4 - Salud
      eps: [''],
      tipoEps: [''],
      licenciaConduccion: [''],
      libretaMilitar: ['']
    });

    this.cargarProgramas();

    // Si está en modo edición
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.id = +idParam;
        this.editando = true;
        this.cargarEstudiante(this.id);
      }
    });
  }

  // 🔹 Cargar programas desde el servicio
  cargarProgramas(): void {
    this.programaService.listarProgramas().subscribe({
      next: (data: any[]) => (this.programas = data),
      error: (err) => {
        Swal.fire('Error', 'Error al cargar programas', 'error');
        console.error('Error al cargar programas:', err);
      }
    });
  }

  // 🔹 Cargar estudiante en modo edición
  cargarEstudiante(id: number): void {
    this.estudianteService.obtenerPorId(id).subscribe({
      next: (est: Estudiante) => {
        if (est) {
          this.form.patchValue(est);
          this.form.get('programaId')?.setValue(est.programa?.id);
        }
      },
      error: (err) => {
        Swal.fire('Error', 'Error al cargar estudiante', 'error');
        console.error('Error al cargar estudiante:', err);
      }
    });
  }

  // 🔹 Cambiar paso adelante o atrás
  cambiarPaso(direccion: number): void {
    const nuevoPaso = this.pasoActual + direccion;
    if (nuevoPaso >= 1 && nuevoPaso <= this.totalPasos) {
      // Validar el paso actual antes de avanzar
      if (direccion > 0 && !this.validarPasoActual()) {
        Swal.fire('Atención', 'Por favor completa los campos requeridos antes de continuar.', 'warning');
        return;
      }
      this.pasoActual = nuevoPaso;
    }
  }

  // 🔹 Ir directamente a un paso (por clic en los círculos)
  irAPaso(paso: number): void {
    if (paso >= 1 && paso <= this.totalPasos) {
      // Permitir retroceder sin validación
      if (paso > this.pasoActual && !this.validarPasoActual()) {
        Swal.fire('Atención', 'Debes completar los campos requeridos antes de avanzar.', 'warning');
        return;
      }
      this.pasoActual = paso;
    }
  }

  // 🔹 Validar campos según el paso actual
  validarPasoActual(): boolean {
    let campos: string[] = [];

    switch (this.pasoActual) {
      case 1:
        campos = ['nombre', 'tipoDocumento', 'documento', 'sexo'];
        break;
      case 2:
        campos = ['correo', 'celular'];
        break;
      case 3:
        campos = ['semestre', 'programaId'];
        break;
      default:
        campos = [];
    }

    const grupo = this.form;
    for (const campo of campos) {
      grupo.get(campo)?.markAsTouched();
      if (grupo.get(campo)?.invalid) {
        return false;
      }
    }
    return true;
  }

  // 🔹 Guardar estudiante (final)
 guardar(): void {
  if (!this.validarPasoActual() || this.form.invalid) {
    Swal.fire('Atención', 'Por favor completa todos los campos requeridos.', 'warning');
    return;
  }

  Swal.fire({
    title: 'Procesando...',
    text: 'Por favor espera mientras se guarda la información',
    allowOutsideClick: false,
    didOpen: () => Swal.showLoading()
  });

  const formData = this.form.getRawValue();
  const estudianteData: Estudiante = {
    ...formData,
    programa: formData.programaId ? { id: formData.programaId } : null
  };

  const peticion = this.editando && this.id
    ? this.estudianteService.actualizar(this.id, estudianteData, this.imagenSeleccionada, this.curriculoSeleccionado)
    : this.estudianteService.crear(estudianteData, this.imagenSeleccionada, this.curriculoSeleccionado);

  peticion.subscribe({
    next: () => {
      Swal.fire({
        title: 'Éxito',
        html: `Gracias <b>${estudianteData.nombre}</b> por ${this.editando ? 'actualizar' : 'registrar'} tus datos.`,
        icon: 'success',
        timer: 4000,
        timerProgressBar: true,
        showConfirmButton: false
      }).then(() => {

        // ✅ Si estaba editando, vuelve a la vista principal
        if (this.editando) {
          this.router.navigate(['/tasks']);
          return;
        }

        // ✅ Reiniciar el formulario completamente
        this.form.reset();
        this.form.markAsPristine();
        this.form.markAsUntouched();

        // ✅ Volver al paso 1
        this.pasoActual = 1;

        // ✅ Limpiar archivos seleccionados
        this.imagenSeleccionada = undefined;
        this.curriculoSeleccionado = undefined;

        // ✅ Asegurar que vuelve al modo "crear"
        this.editando = false;
      });
    },
    error: (err) => {
      console.error('❌ Error al guardar estudiante:', err);
      Swal.fire('Error', 'No se pudo guardar el estudiante. Intenta nuevamente.', 'error');
    }
  });
}

  // 🔹 Manejo de archivos
  onImagenSelected(event: any): void {
    this.imagenSeleccionada = event.target.files[0];
  }

  onCurriculoSelected(event: any): void {
    this.curriculoSeleccionado = event.target.files[0];
  }
}
















