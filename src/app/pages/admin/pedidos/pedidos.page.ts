import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonButton,
  IonSelect,
  IonSelectOption,
  IonBadge
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-pedidos',
  templateUrl: './pedidos.page.html',
  styleUrls: ['./pedidos.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardContent,
    IonButton,
    IonSelect,
    IonSelectOption,
    IonBadge,
    CommonModule,
    FormsModule
  ]
})

export class PedidosPage implements OnInit {

  pedidos = [
    {
      id: 1,
      cliente: 'Juan Pérez',
      direccion: 'Comas, Lima',
      estado: 'Pendiente',
      repartidor: 'Sin asignar',
      total: 72,
      productos: [
        { nombre: 'Alcohol', cantidad: 2 },
        { nombre: 'Jarabe', cantidad: 1 }
      ]
    },

    {
      id: 2,
      cliente: 'María López',
      direccion: 'Los Olivos',
      estado: 'En camino',
      repartidor: 'Carlos',
      total: 45,
      productos: [
        { nombre: 'Paracetamol', cantidad: 3 },
        { nombre: 'Ibuprofeno', cantidad: 1 }
      ]
    }
  ];

  repartidores = [
    'Carlos',
    'Luis',
    'Pedro'
  ];

  constructor() { }

  ngOnInit() {
  }

  cambiarEstado(pedido: any) {

    if (pedido.estado === 'Pendiente') {
      pedido.estado = 'Preparando';
    }

    else if (pedido.estado === 'Preparando') {
      pedido.estado = 'En camino';
    }

    else if (pedido.estado === 'En camino') {
      pedido.estado = 'Entregado';
    }

  }

}