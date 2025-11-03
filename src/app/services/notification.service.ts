import { Injectable, ApplicationRef, EnvironmentInjector, createComponent } from '@angular/core';
import { NotificationComponent } from '../components/notification/notification.component';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor(
    private appRef: ApplicationRef,
    private environmentInjector: EnvironmentInjector
  ) {}

  private getContainer(): HTMLElement {
    let container = document.getElementById('notification-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'notification-container';
      document.body.appendChild(container);
    }
    return container;
  }

  show(message: string, type: 'success' | 'error' | 'info' = 'info', duration: number = 5000) {
    const componentRef = createComponent(NotificationComponent, {
      environmentInjector: this.environmentInjector
    });

    componentRef.instance.message = message;
    componentRef.instance.type = type;
    componentRef.instance.duration = duration;

    this.appRef.attachView(componentRef.hostView);
    this.getContainer().appendChild(componentRef.location.nativeElement);

    setTimeout(() => {
      this.appRef.detachView(componentRef.hostView);
      componentRef.destroy();
    }, duration + 800);
  }

  success(message: string, duration: number = 5000) {
    this.show(message, 'success', duration);
  }

  error(message: string, duration: number = 5000) {
    this.show(message, 'error', duration);
  }

  info(message: string, duration: number = 5000) {
    this.show(message, 'info', duration);
  }
}


