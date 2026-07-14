import { Component } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonLabel
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  trashOutline,
  qrCodeOutline,
  cardOutline,
  cashOutline
} from 'ionicons/icons';

import { CarritoService } from '../../../core/services/carrito.service';

@Component({
  selector: 'app-carrito',
  templateUrl: './carrito.page.html',
  styleUrls: ['./carrito.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    NgFor,
    RouterModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonLabel
  ]
})
export class CarritoPage {

  constructor(
    public carritoService: CarritoService,
    private router: Router
  ) {
    addIcons({
      arrowBackOutline,
      trashOutline,
      qrCodeOutline,
      cardOutline,
      cashOutline
    });
  }

  get pedido() {
    return this.carritoService.getPedido();
  }

  total(): number {
    return this.carritoService.total();
  }

  eliminar(item: any) {
    this.carritoService.eliminar(item);
  }

  comprar() {
    alert('Compra realizada correctamente');
    this.carritoService.vaciar();
  }

  pagarConTarjeta() {
    this.router.navigate(['/cliente/pago-tarjeta']);
  }
  
pagarConYape() {
    this.router.navigate(['/cliente/pago-yape']);
  }
}