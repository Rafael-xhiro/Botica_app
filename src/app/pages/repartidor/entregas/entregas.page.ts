import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  personOutline,
  locationOutline,
  callOutline,
  cashOutline,
  checkmarkCircleOutline,
  checkmarkCircle,
  bicycleOutline,
  logOutOutline
} from 'ionicons/icons';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  updateDoc,
  query,
  where
} from '@angular/fire/firestore';
import { Auth, signOut } from '@angular/fire/auth';

@Component({
  selector: 'app-entregas',
  templateUrl: './entregas.page.html',
  styleUrls: ['./entregas.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
    CommonModule
  ]
})
export class EntregasPage implements OnInit {
  private firestore = inject(Firestore);
  private auth = inject(Auth);
  private router = inject(Router);

  entregas: any[] = [];

  constructor() {
    addIcons({
      personOutline,
      locationOutline,
      callOutline,
      cashOutline,
      checkmarkCircleOutline,
      checkmarkCircle,
      bicycleOutline,
      logOutOutline
    });
  }

  ngOnInit(): void {
    this.cargarEntregas();
  }

  cargarEntregas(): void {
    const uid = this.auth.currentUser?.uid;

    const q = query(
      collection(this.firestore, 'pedidos'),
      where('repartidorId', '==', uid)
    );

    collectionData(q, { idField: 'id' }).subscribe((pedidos: any[]) => {
      this.entregas = pedidos;
    });
  }

  async marcarEntregado(id: string): Promise<void> {
    const ref = doc(this.firestore, `pedidos/${id}`);
    await updateDoc(ref, {
      estado: 'entregado'
    });
  }

  async cerrarSesion(): Promise<void> {
    await signOut(this.auth);
    this.router.navigate(['/auth/login']);
  }
}