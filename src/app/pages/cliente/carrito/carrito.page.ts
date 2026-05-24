import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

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
  imports: [CommonModule, IonicModule, RouterModule]
})
export class CarritoPage {

  constructor(public carritoService: CarritoService) {
    addIcons({
      'arrow-back-outline': arrowBackOutline,
      'trash-outline': trashOutline,
      'qr-code-outline': qrCodeOutline,
      'card-outline': cardOutline,
      'cash-outline': cashOutline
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
}