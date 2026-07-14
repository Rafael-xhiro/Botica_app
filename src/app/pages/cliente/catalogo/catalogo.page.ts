import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButtons, IonButton, IonIcon, IonGrid,
  IonRow, IonCol, IonCard, IonCardHeader,
  IonCardTitle, IonCardSubtitle, IonCardContent,
  IonImg, IonBadge, IonFooter
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cartOutline, arrowBackOutline } from 'ionicons/icons';
import { CarritoService } from '../../../core/services/carrito.service';
import { Medicamentos, Medicamento } from '../../../core/services/medicamentos';

@Component({
  selector: 'app-catalogo',
  templateUrl: './catalogo.page.html',
  styleUrls: ['./catalogo.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButtons, IonButton, IonIcon, IonGrid,
    IonRow, IonCol, IonCard, IonCardHeader,
    IonCardTitle, IonCardSubtitle, IonCardContent,
    IonImg, IonBadge, IonFooter
  ]
})
export class CatalogoPage implements OnInit {

  medicamentos: (Medicamento & { cantidad: number })[] = [];

  constructor(
    private carritoService: CarritoService,
    private medicamentosService: Medicamentos
  ) {
    addIcons({ cartOutline, arrowBackOutline });
  }

  ngOnInit() {
    this.medicamentosService.obtenerTodos().subscribe(lista => {
      this.medicamentos = lista.map(m => ({ ...m, cantidad: 0 }));
      this.carritoService.medicamentos = this.medicamentos;
    });
  }

  agregar(item: any) {
    if (item.cantidad < item.stock) item.cantidad++;
  }

  quitar(item: any) {
    if (item.cantidad > 0) item.cantidad--;
  }

  totalItems() {
    return this.medicamentos.reduce((total, item) => total + item.cantidad, 0);
  }
}