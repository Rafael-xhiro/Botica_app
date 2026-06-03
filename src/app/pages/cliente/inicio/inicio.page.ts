import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  carOutline, gridOutline, cartOutline
} from 'ionicons/icons';
import { Auth } from '@angular/fire/auth';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton, IonIcon, CommonModule]
})
export class InicioPage implements OnInit {

  public router = inject(Router);
  private auth = inject(Auth);
  private firestore = inject(Firestore);

  nombreUsuario = '';
  totalCarrito = 0;

  tips = [
    'Presenta tu receta médica para medicamentos controlados.',
    'Puedes revisar el catálogo en cualquier momento.',
    'Aprovecha las promociones del día.'
  ];

  constructor() {
    addIcons({ carOutline, gridOutline, cartOutline });
  }

  async ngOnInit() {
    const uid = this.auth.currentUser?.uid;
    if (!uid) return;

    const snap = await getDoc(doc(this.firestore, `usuarios/${uid}`));

    if (snap.exists()) {
      this.nombreUsuario = snap.data()['nombre']?.split(' ')[0] || 'Cliente';
    }
  }
}