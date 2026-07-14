import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar,
  IonTitle, IonButton, IonIcon,
  IonItem, IonInput, IonSelect,
  IonSelectOption, IonToggle, IonButtons
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { arrowBackOutline } from 'ionicons/icons';

@Component({
  selector: 'app-pago-tarjeta',
  templateUrl: './pago-tarjeta.page.html',
  styleUrls: ['./pago-tarjeta.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    IonContent, IonHeader, IonToolbar,
    IonTitle, IonButton, IonIcon,
    IonItem, IonInput, IonSelect,
    IonSelectOption, IonToggle, IonButtons
  ]
})
export class PagoTarjetaPage {

  guardarTarjeta = true;

  meses = ['01','02','03','04','05','06','07','08','09','10','11','12'];
  anios = [2025,2026,2027,2028,2029,2030,2031,2032];

  constructor() {
    addIcons({ arrowBackOutline });
  }

  pagar() {
    alert('Pago realizado correctamente');
  }
}