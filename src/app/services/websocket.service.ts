import { Injectable } from '@angular/core';
import { Client, Stomp } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  // Usamos '!' para indicar a TypeScript que esta propiedad será inicializada.
  private client!: Client;

  constructor() {
    this.initializeConnection();
  }

  initializeConnection() {
    // 🔹 URL COMPLETA Y CORRECTA DE TU BACKEND
    const socket = new SockJS('https://taskpathbackend.onrender.com/ws-notificaciones');
    this.client = Stomp.over(socket);

    this.client.onConnect = () => {
      console.log('✅ Conectado al WebSocket de notificaciones');
    };

    this.client.onDisconnect = () => {
      console.log('❌ Desconectado del WebSocket');
    };
  }

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.client.connected) {
        resolve();
        return;
      }

      this.client.onConnect = () => {
        console.log('✅ Conectado al WebSocket de notificaciones');
        resolve();
      };

      this.client.onStompError = (frame) => {
        console.error('Error de STOMP:', frame);
        reject(frame);
      };

      // Activamos la conexión
      this.client.activate();
    });
  }

  subscribeToNotifications(callback: (message: any) => void): void {
    this.connect().then(() => {
      // Nos suscribimos al tópico que definimos en el backend
      this.client.subscribe('/topic/notificaciones', (message) => {
        callback(JSON.parse(message.body));
      });
    });
  }

  disconnect() {
    if (this.client && this.client.connected) {
      this.client.deactivate();
    }
  }
}