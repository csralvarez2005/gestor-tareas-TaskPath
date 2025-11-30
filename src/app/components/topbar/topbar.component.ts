import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, HostListener, OnInit, Output } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthResponse } from '../../models/auth-response.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.css']
})
export class TopbarComponent implements OnInit {

  showMenu = false;
  usuario?: AuthResponse;

  // Evento para pedir al padre abrir el modal
  @Output() abrirModalTarea = new EventEmitter<void>();

  constructor(
    private authService: AuthService,
    private router: Router,
    private eRef: ElementRef
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuarioActual();
  }

  // Emite al padre
  abrirModal() {
    this.abrirModalTarea.emit();
  }

  toggleMenu() {
    this.showMenu = !this.showMenu;
  }

  closeMenu() {
    this.showMenu = false;
  }

  @HostListener('document:click', ['$event'])
  clickFuera(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.showMenu = false;
    }
  }

  get inicialUsuario(): string {
    return this.usuario?.nombre?.charAt(0).toUpperCase() ?? 'U';
  }

  get rol(): string {
    return this.usuario?.cargo?.nombreCargo?.toUpperCase() ?? '';
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}