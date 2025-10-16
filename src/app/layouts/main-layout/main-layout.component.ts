import { Component, OnDestroy } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { ToolsPanelComponent } from '../../components/tools-panel/tools-panel.component';
import { TopbarComponent } from '../../components/topbar/topbar.component';
import { CommonModule } from '@angular/common';
import { Subject, filter, takeUntil } from 'rxjs';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,       // para <router-outlet>
    SidebarComponent,   // para <app-sidebar>
    ToolsPanelComponent,// para <app-tools-panel>
    TopbarComponent     // para <app-topbar>
  ],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent implements OnDestroy {

  esEstudianteForm = false;
  esPerfil = false;

  private destroy$ = new Subject<void>();

  constructor(private router: Router) {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd), // 👈 solo cuando termina la navegación
        takeUntil(this.destroy$)
      )
      .subscribe((event: any) => {
        const url = event.urlAfterRedirects;

        // si la URL contiene "estudiantes/nuevo" o "estudiantes/editar"
        this.esEstudianteForm = url.includes('estudiantes/nuevo') || url.includes('estudiantes/editar');

        // si la URL contiene "perfil"
        this.esPerfil = url.includes('perfil');
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
