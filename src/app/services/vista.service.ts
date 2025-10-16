import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class VistaService {
  private _vista: 'tabla' | 'cards' = 'tabla';

  get vista(): 'tabla' | 'cards' {
    return this._vista;
  }

  set vista(v: 'tabla' | 'cards') {
    this._vista = v;
    // 👇 Guardamos en localStorage para persistencia entre sesiones
    localStorage.setItem('vistaEstudiantes', v);
  }

  constructor() {
    const guardada = localStorage.getItem('vistaEstudiantes') as 'tabla' | 'cards' | null;
    if (guardada) {
      this._vista = guardada;
    }
  }
}