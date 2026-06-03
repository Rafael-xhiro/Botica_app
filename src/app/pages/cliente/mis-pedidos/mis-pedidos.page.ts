import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonIcon,
  IonBadge,
  IonButtons,
  IonButton
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  cartOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-mis-pedidos',
  templateUrl: './mis-pedidos.page.html',
  styleUrls: ['./mis-pedidos.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardContent,
    IonIcon,
    IonBadge,
    IonButtons,
    IonButton
  ]
})
export class MisPedidosPage implements OnInit {

  pedidos = [
    {
      id: '#001',
      fecha: '20/05/2026',
      estado: 'Entregado',
      total: 132,
      productos: [
        {
          nombre: 'Alcohol',
          cantidad: 6,
          precio: 72,
          imagen: 'assets/img/alcohol.png'
        },
        {
          nombre: 'Jarabe',
          cantidad: 4,
          precio: 60,
          imagen: 'assets/img/jarabe.png'
        }
      ]
    },

    {
      id: '#002',
      fecha: '22/05/2026',
      estado: 'En camino',
      total: 31,
      productos: [
        {
          nombre: 'Paracetamol',
          cantidad: 3,
          precio: 15,
          imagen: 'assets/img/paracetamol.png'
        },

        {
          nombre: 'Ibuprofeno',
          cantidad: 2,
          precio: 16,
          imagen: 'assets/img/ibuprofeno.png'
        }
      ]
    }
  ];

  constructor() {
    addIcons({
      arrowBackOutline,
      cartOutline
    });
  }

  ngOnInit() {}

}