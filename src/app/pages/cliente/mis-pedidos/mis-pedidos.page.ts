import { Component, OnInit, NgZone, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar,
  IonIcon, IonButton, IonButtons
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline, timeOutline, checkmarkCircleOutline,
  bicycleOutline, cubeOutline, closeCircleOutline
} from 'ionicons/icons';
import { Firestore, collection, onSnapshot, query, where } from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';

@Component({
  selector: 'app-mis-pedidos',
  templateUrl: './mis-pedidos.page.html',
  styleUrls: ['./mis-pedidos.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    IonContent, IonHeader, IonToolbar,
    IonIcon, IonButton, IonButtons
  ]
})
export class MisPedidosPage implements OnInit {

  private firestore = inject(Firestore);
  private auth      = inject(Auth);
  private ngZone    = inject(NgZone);

  pedidos: any[] = [];

  constructor() {
    addIcons({
      arrowBackOutline, timeOutline, checkmarkCircleOutline,
      bicycleOutline, cubeOutline, closeCircleOutline
    });
  }

  ngOnInit() {
    const uid = this.auth.currentUser?.uid;
    if (!uid) return;

    const col = collection(this.firestore, 'pedidos');
    const q = query(col, where('uid', '==', uid));
    onSnapshot(q, snapshot => {
      this.ngZone.run(() => {
        this.pedidos = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      });
    });
  }

  iconoEstado(estado: string) {
    switch (estado) {
      case 'Pendiente':  return 'time-outline';
      case 'Preparando': return 'cube-outline';
      case 'En camino':  return 'bicycle-outline';
      case 'Entregado':  return 'checkmark-circle-outline';
      case 'Cancelado':  return 'close-circle-outline';
      default:           return 'time-outline';
    }
  }

  colorEstado(estado: string) {
    switch (estado) {
      case 'Pendiente':  return '#f59e0b';
      case 'Preparando': return '#3b82f6';
      case 'En camino':  return '#8b5cf6';
      case 'Entregado':  return '#10b981';
      case 'Cancelado':  return '#ef4444';
      default:           return '#888';
    }
  }
}