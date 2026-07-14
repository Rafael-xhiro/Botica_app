import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButton, IonIcon, IonItem, IonInput,
  IonSelect, IonSelectOption, IonButtons,
  IonFooter, IonLabel, IonCheckbox,
  IonCard, IonCardContent,
  AlertController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { arrowBackOutline } from 'ionicons/icons';
import { CarritoService } from '../../../core/services/carrito.service';

@Component({
  selector: 'app-pago-tarjeta',
  templateUrl: './pago-tarjeta.page.html',
  styleUrls: ['./pago-tarjeta.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButton, IonIcon, IonItem, IonInput,
    IonSelect, IonSelectOption, IonButtons,
    IonFooter, IonLabel, IonCheckbox,
    IonCard, IonCardContent
  ]
})
export class PagoTarjetaPage {

  private carritoService = inject(CarritoService);
  private alertCtrl      = inject(AlertController);
  private router         = inject(Router);

  guardarTarjeta = true;
  direccion      = '';
  numeroTarjeta  = '';
  titular        = '';
  mesExpiracion  = '';
  anioExpiracion = 0;
  cvv            = '';

  meses = ['01','02','03','04','05','06','07','08','09','10','11','12'];
  anios = [2025,2026,2027,2028,2029,2030,2031,2032];

  constructor() {
    addIcons({ arrowBackOutline });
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

    if (!this.numeroTarjeta || !this.titular || !this.mesExpiracion || !this.cvv) {
      const a = await this.alertCtrl.create({
        header: 'Datos incompletos',
        message: 'Completa todos los datos de la tarjeta.',
        buttons: ['OK']
      });
      await a.present();
      return;
    }

    await this.carritoService.guardarPedido(this.direccion, 'Tarjeta');

    const ok = await this.alertCtrl.create({
      header: '¡Pago realizado!',
      message: 'Tu pedido fue registrado. Pronto comenzaremos a prepararlo.',
      buttons: [{
        text: 'Ver mis pedidos',
        handler: () => this.router.navigate(['/cliente/mis-pedidos'])
      }]
    });
    await ok.present();
  }
}