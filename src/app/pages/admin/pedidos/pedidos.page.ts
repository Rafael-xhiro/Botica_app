import { Component, OnInit, NgZone, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  IonContent, IonButton, IonIcon, IonInput, IonItem,
  AlertController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline, locationOutline, bicycleOutline,
  receiptOutline, arrowForwardOutline, trashOutline,
  closeCircleOutline, checkmarkOutline, createOutline
} from 'ionicons/icons';
import {
  Firestore, collection, onSnapshot,
  doc, updateDoc, deleteDoc
} from '@angular/fire/firestore';

@Component({
  selector: 'app-pedidos',
  templateUrl: './pedidos.page.html',
  styleUrls: ['./pedidos.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    IonContent, IonButton, IonIcon, IonInput, IonItem
  ]
})
export class PedidosPage implements OnInit {

  private firestore  = inject(Firestore);
  private ngZone     = inject(NgZone);
  private alertCtrl  = inject(AlertController);

  pedidos: any[] = [];
  readonly estados = ['Pendiente', 'Preparando', 'En camino', 'Entregado'];

  get estadisticas() {
    return [
      { label: 'Pendientes', total: this.contar('Pendiente'),  color: '#f59e0b' },
      { label: 'Preparando', total: this.contar('Preparando'), color: '#3b82f6' },
      { label: 'En camino',  total: this.contar('En camino'),  color: '#8b5cf6' },
      { label: 'Entregados', total: this.contar('Entregado'),  color: '#10b981' },
    ];
  }

  constructor() {
    addIcons({
      arrowBackOutline, locationOutline, bicycleOutline,
      receiptOutline, arrowForwardOutline, trashOutline,
      closeCircleOutline, checkmarkOutline, createOutline
    });
  }

  ngOnInit() {
    const col = collection(this.firestore, 'pedidos');
    onSnapshot(col, snapshot => {
      this.ngZone.run(() => {
        this.pedidos = snapshot.docs.map(d => ({
          id: d.id,
          _editandoRepartidor: false,
          _repartidorTemp: '',
          ...d.data()
        }));
      });
    });
  }

  contar(estado: string) {
    return this.pedidos.filter(p => p.estado === estado).length;
  }

  slugEstado(estado: string) {
    return estado?.toLowerCase().replace(' ', '-') || 'pendiente';
  }

  siguienteEstado(estado: string) {
    const idx = this.estados.indexOf(estado);
    return idx >= 0 && idx < this.estados.length - 1
      ? this.estados[idx + 1] : 'Entregado';
  }

  async cambiarEstado(pedido: any) {
    const idx = this.estados.indexOf(pedido.estado);
    if (idx < this.estados.length - 1) {
      const ref = doc(this.firestore, 'pedidos', pedido.id);
      await updateDoc(ref, { estado: this.estados[idx + 1] });
    }
  }

  async cancelarPedido(pedido: any) {
    const alert = await this.alertCtrl.create({
      header: 'Cancelar pedido',
      message: `¿Seguro que deseas cancelar el pedido de ${pedido.cliente}?`,
      buttons: [
        { text: 'No', role: 'cancel' },
        {
          text: 'Sí, cancelar',
          handler: async () => {
            const ref = doc(this.firestore, 'pedidos', pedido.id);
            await updateDoc(ref, { estado: 'Cancelado' });
          }
        }
      ]
    });
    await alert.present();
  }

  async eliminarPedido(pedido: any) {
    const alert = await this.alertCtrl.create({
      header: 'Eliminar pedido',
      message: `¿Eliminar definitivamente el pedido de ${pedido.cliente}?`,
      buttons: [
        { text: 'No', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: async () => {
            await deleteDoc(doc(this.firestore, 'pedidos', pedido.id));
          }
        }
      ]
    });
    await alert.present();
  }

  editarRepartidor(pedido: any) {
    pedido._repartidorTemp = pedido.repartidor || '';
    pedido._editandoRepartidor = true;
  }

  async guardarRepartidor(pedido: any) {
    const ref = doc(this.firestore, 'pedidos', pedido.id);
    await updateDoc(ref, { repartidor: pedido._repartidorTemp });
    pedido.repartidor = pedido._repartidorTemp;
    pedido._editandoRepartidor = false;
  }

  cancelarEditarRepartidor(pedido: any) {
    pedido._editandoRepartidor = false;
  }
}