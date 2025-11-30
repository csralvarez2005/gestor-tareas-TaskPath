import { Routes } from '@angular/router';

// Componentes principales
import { LoginComponent } from './components/login/login.component';
import { PerfilComponent } from './components/perfil/perfil.component';
import { TasksComponent } from './components/tasks/tasks.component';
import { EstudianteListComponent } from './components/estudiante-list/estudiante-list.component';
import { EstudianteFormComponent } from './components/estudiante-form/estudiante-form.component';
import { CrearProyectoComponent } from './components/crear-proyecto/crear-proyecto.component';
import { ListarProyectoComponent } from './components/listar-proyecto/listar-proyecto.component';
import { TareaComponent } from './components/tarea/tarea.component';

// 👉 Nuevo componente de predicción
import { PrediccionComponent } from './components/prediccion/prediccion.component';

// Layouts
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';

// Guards
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [

  {
    path: 'login',
    component: AuthLayoutComponent,
    children: [
      { path: '', component: LoginComponent }
    ]
  },

  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'tasks', component: TasksComponent },
      { path: 'tarea', component: TareaComponent },

      { path: 'estudiantes', component: EstudianteListComponent },
      { path: 'estudiantes/nuevo', component: EstudianteFormComponent },

      { path: 'crear-proyecto', component: CrearProyectoComponent },
      { path: 'proyectos', component: ListarProyectoComponent },
      { path: 'proyectos/editar/:id', component: CrearProyectoComponent },

      { path: 'perfil/:id', component: PerfilComponent },
      { path: 'perfil/estudiante/:id', component: EstudianteFormComponent },

      // 👉 NUEVA RUTA: Módulo de predicción
      { path: 'prediccion', component: PrediccionComponent },

      { path: '', redirectTo: 'tasks', pathMatch: 'full' }
    ]
  },

  { path: '**', redirectTo: '' }
];


