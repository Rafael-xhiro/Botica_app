import { Injectable, inject, NgZone } from '@angular/core';
import { Firestore, collection, addDoc, Timestamp } from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';

@Injectable({ providedIn: 'root' })
export class CarritoService {

  private firestore = inject(Firestore);
  private auth      = inject(Auth);

  medicamentos: any[] = [];

  getPedido(): any[] {
    return this.medicamentos.filter(item => item.cantidad > 0);
  }

  total(): number {
    return this.getPedido().reduce(
      (acc, item) => acc + (item.precio * item.cantidad), 0
    );
  }

  eliminar(item: any) { item.cantidad = 0; }

  vaciar() { this.medicamentos.forEach(item => item.cantidad = 0); }

  async guardarPedido(direccion: string, metodoPago: string) {
    const usuario = this.auth.currentUser;
    const productos = this.getPedido().map(item => ({
      nombre: item.nombre,
      cantidad: item.cantidad,
      precio: item.precio
    }));

    await addDoc(collection(this.firestore, 'pedidos'), {
      cliente: usuario?.displayName || usuario?.email || 'Cliente',
      uid: usuario?.uid || '',
      direccion,
      metodoPago,
      productos,
      total: this.total(),
      estado: 'Pendiente',
      repartidor: '',
      fecha: Timestamp.now()
    });

    this.vaciar();
  }
}