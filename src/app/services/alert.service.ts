import { Injectable } from '@angular/core';
import Swal, { SweetAlertIcon } from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  private showAlert(
    title: string,
    html: string,
    icon: SweetAlertIcon = 'info',
    timer: number = 3000
  ) {
    return Swal.fire({
      title,
      html,                    
      icon,
      timer,
      showConfirmButton: false,
      timerProgressBar: true,
      position: 'top-end',
      toast: true
    });
  }

  success(message: string, title: string = 'Éxito', duration: number = 3000) {
    return this.showAlert(title, message, 'success', duration);
  }

  error(message: string, title: string = 'Error', duration: number = 3000) {
    return this.showAlert(title, message, 'error', duration);
  }

  info(message: string, title: string = 'Información', duration: number = 3000) {
    return this.showAlert(title, message, 'info', duration);
  }

  warning(message: string, title: string = 'Advertencia', duration: number = 3000) {
    return this.showAlert(title, message, 'warning', duration);
  }
}