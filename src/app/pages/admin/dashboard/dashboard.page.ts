import { Component, OnInit, NgZone, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { medkitOutline, receiptOutline, logOutOutline } from 'ionicons/icons';
import { Firestore, collection, onSnapshot, query, where, Timestamp } from '@angular/fire/firestore';
import { Auth, signOut } from '@angular/fire/auth';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton, IonIcon, CommonModule]
})
export class DashboardPage implements OnInit {

  private firestore = inject(Firestore);
  private auth     = inject(Auth);
  private router   = inject(Router);
  private ngZone   = inject(NgZone);

  pedidosHoy = 0;
  totalMedicamentos = 0;
  productosStockBajo: any[] = [];

  constructor() {
    addIcons({ medkitOutline, receiptOutline, logOutOutline });
  }

  ngOnInit() {
    this.cargarMedicamentos();
    this.cargarPedidosHoy();
  }

  cargarMedicamentos() {
    const col = collection(this.firestore, 'medicamentos');
    onSnapshot(col, snapshot => {
      this.ngZone.run(() => {
        const productos = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
        this.totalMedicamentos = productos.length;
        this.productosStockBajo = productos.filter((p: any) => p.stock <= 5);
      });
    });
  }

  cargarPedidosHoy() {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const col = collection(this.firestore, 'pedidos');
    const q = query(col, where('fecha', '>=', Timestamp.fromDate(hoy)));
    onSnapshot(q, snapshot => {
      this.ngZone.run(() => {
        this.pedidosHoy = snapshot.docs.length;
      });
    });
  }

  irA(ruta: string) {
    this.router.navigate([ruta]);
  }

  async cerrarSesion() {
    await signOut(this.auth);
    this.router.navigate(['/auth/login']);
  }
}