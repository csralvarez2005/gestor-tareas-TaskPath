import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-tools-panel',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './tools-panel.component.html',
  styleUrls: ['./tools-panel.component.css'] 
})
export class ToolsPanelComponent {
  constructor(private router: Router) {}

  // 👇 Método que usas en el HTML para marcar activo
  isActive(route: string): boolean {
    return this.router.url.startsWith(route);
  }
}
