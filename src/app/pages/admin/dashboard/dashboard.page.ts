import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonButtons, IonButton, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { medkitOutline, receiptOutline, logOutOutline } from 'ionicons/icons';
import {
  Firestore, collection, collectionData, query, where
} from '@angular/fire/firestore';
import { Auth, signOut } from '@angular/fire/auth';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonButtons, IonButton, IonIcon,
    CommonModule
  ]
})
export class DashboardPage implements OnInit {
  private firestore = inject(Firestore);
  private auth = inject(Auth);
  private router = inject(Router);

  pedidosHoy = 0;
  totalMedicamentos = 0;
  productosStockBajo: any[] = [];

  constructor() {
    addIcons({ medkitOutline, receiptOutline, logOutOutline });
  }

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    collectionData(collection(this.firestore, 'productos'), { idField: 'id' })
      .subscribe((productos: any[]) => {
        this.totalMedicamentos = productos.length;
        this.productosStockBajo = productos.filter(p => p.stock <= 5);
      });

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    collectionData(
      query(collection(this.firestore, 'pedidos'), where('fecha', '>=', hoy))
    ).subscribe((pedidos: any[]) => {
      this.pedidosHoy = pedidos.length;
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