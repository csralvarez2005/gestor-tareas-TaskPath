// src/app/shared/components/notification/notification.component.ts
import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css']
})
export class NotificationComponent implements OnInit {
  @Input() message: string = '';
  @Input() type: 'success' | 'error' | 'info' = 'info';
  @Input() duration: number = 5000;

  progress = 100;
  private intervalId?: any;
  private timeoutId?: any;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    const notificationEl = this.el.nativeElement.querySelector('.notification');

    // Entrada suave
    setTimeout(() => notificationEl.classList.add('show'), 30);

    // Barra de progreso
    const tickMs = 100;
    const step = 100 / (this.duration / tickMs);
    this.intervalId = setInterval(() => {
      this.progress = Math.max(0, this.progress - step);
      if (this.progress <= 0) {
        clearInterval(this.intervalId);
      }
    }, tickMs);

    // Cierre automático
    this.timeoutId = setTimeout(() => this.close(), this.duration);
  }

  close() {
    const notificationEl = this.el.nativeElement.querySelector('.notification');
    notificationEl.classList.remove('show');
    notificationEl.classList.add('fade-out');
    setTimeout(() => this.destroy(), 280);
  }

  private destroy() {
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.timeoutId) clearTimeout(this.timeoutId);
    this.el.nativeElement.remove();
  }
}

