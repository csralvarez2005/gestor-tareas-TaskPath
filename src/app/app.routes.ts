import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { PerfilComponent } from './components/perfil/perfil.component';
import { TasksComponent } from './components/tasks/tasks.component';
import { EstudianteListComponent } from './components/estudiante-list/estudiante-list.component';
import { EstudianteFormComponent } from './components/estudiante-form/estudiante-form.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { AuthGuard } from './guards/auth.guard';
import { CrearProyectoComponent } from './components/crear-proyecto/crear-proyecto.component';
import { ListarProyectoComponent } from './components/listar-proyecto/listar-proyecto.component'; // 👈 nuevo import

export const routes: Routes = [
  {
    path: 'login',
    component: AuthLayoutComponent,
    children: [
      { path: '', component: LoginComponent }
    ]
  },
  {
    path: 'perfil',
    component: AuthLayoutComponent,
    children: [    
      { path: '', component: PerfilComponent },     
      { path: ':id', component: PerfilComponent }
    ]
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'tasks', component: TasksComponent },
      { path: 'estudiantes', component: EstudianteListComponent },
      { path: 'estudiantes/nuevo', component: EstudianteFormComponent }, // 👈 corregido
      { path: 'crear-proyecto', component: CrearProyectoComponent }, 
      { path: 'proyectos', component: ListarProyectoComponent }, // 👈 nuevo endpoint
      { path: '', redirectTo: 'tasks', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];



