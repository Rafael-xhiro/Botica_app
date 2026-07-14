import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButton, IonIcon, IonItem, IonInput,
  IonLabel, IonFooter, IonSelect,
  IonCard, IonCardContent,
  IonButtons, IonSelectOption,
  AlertController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { arrowBackOutline, qrCodeOutline } from 'ionicons/icons';
import { CarritoService } from '../../../core/services/carrito.service';

@Component({
  selector: 'app-pago-yape',
  templateUrl: './pago-yape.page.html',
  styleUrls: ['./pago-yape.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButton, IonIcon, IonItem, IonInput,
    IonLabel, IonFooter, IonSelect,
    IonCard, IonCardContent,
    IonButtons, IonSelectOption
  ]
})
export class PagoYapePage {

  private carritoService = inject(CarritoService);
  private alertCtrl      = inject(AlertController);
  private router         = inject(Router);

  telefono  = '';
  direccion = '';
  provincia = '';
  ciudad    = '';
  nombres   = '';
  apellidos = '';
  dni       = '';
  correo    = '';
  pais      = 'Perú';

  constructor() {
    addIcons({ arrowBackOutline, qrCodeOutline });
  }

  async pagar() {
    if (!this.direccion.trim()) {
      const a = await this.alertCtrl.create({
        header: 'Falta dirección',
        message: 'Ingresa tu dirección de entrega.',
        buttons: ['OK']
      });
      await a.present();
      return;
    }

    if (!this.telefono.trim()) {
      const a = await this.alertCtrl.create({
        header: 'Falta teléfono',
        message: 'Ingresa el número con el que realizaste el Yape.',
        buttons: ['OK']
      });
      await a.present();
      return;
    }

    await this.carritoService.guardarPedido(
      `${this.direccion}, ${this.ciudad}, ${this.provincia}`,
      'Yape'
    );

    const ok = await this.alertCtrl.create({
      header: '¡Pago con Yape confirmado!',
      message: 'Tu pedido fue registrado. Pronto comenzaremos a prepararlo.',
      buttons: [{
        text: 'Ver mis pedidos',
        handler: () => this.router.navigate(['/cliente/mis-pedidos'])
      }]
    });
    await ok.present();
  }
}