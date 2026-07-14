import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar,
  IonTitle, IonButton, IonIcon,
  IonItem, IonInput, IonButtons
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { arrowBackOutline } from 'ionicons/icons';

@Component({
  selector: 'app-pago-yape',
  templateUrl: './pago-yape.page.html',
  styleUrls: ['./pago-yape.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    IonContent, IonHeader, IonToolbar,
    IonTitle, IonButton, IonIcon,
    IonItem, IonInput, IonButtons
  ]
})
export class PagoYapePage {

  nombres = '';
  apellidos = '';
  dni = '';
  telefono = '';
  correo = '';
  direccion = '';
  pais = 'Perú';
  provincia = '';
  ciudad = '';

  constructor() {
    addIcons({ arrowBackOutline });
  }

  pagar() {
    alert('Pago realizado correctamente');
  }
}