import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import { addIcons } from 'ionicons';
import {
  cartOutline,
  arrowBackOutline
} from 'ionicons/icons';

import { CarritoService } from '../../../core/services/carrito.service';

@Component({
  selector: 'app-catalogo',
  templateUrl: './catalogo.page.html',
  styleUrls: ['./catalogo.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    RouterModule
  ]
})
export class CatalogoPage {

  constructor(private carritoService: CarritoService){
    addIcons({
      'cart-outline': cartOutline,
      'arrow-back-outline': arrowBackOutline
    });
  }

  medicamentos = [
    {
      nombre: 'Paracetamol',
      descripcion: 'Para dolor y fiebre',
      precio: 5,
      stock: 20,
      cantidad: 0,
      imagen: 'assets/medicamentos/Paracetamol.jpg'
    },
    {
      nombre: 'Ibuprofeno',
      descripcion: 'Antiinflamatorio',
      precio: 8,
      stock: 15,
      cantidad: 0,
      imagen: 'assets/medicamentos/Ibuprofeno.jpg'
    },
    {
      nombre: 'Alcohol',
      descripcion: 'Desinfectante',
      precio: 12,
      stock: 10,
      cantidad: 0,
      imagen: 'assets/medicamentos/Alcohol.jpg'
    },
    {
      nombre: 'Jarabe',
      descripcion: 'Para la tos',
      precio: 15,
      stock: 8,
      cantidad: 0,
      imagen: 'assets/medicamentos/Jarabe.jpg'
    }
  ];

  ngOnInit() {
    this.carritoService.medicamentos = this.medicamentos;
  }

  agregar(item:any){
    if(item.cantidad < item.stock){
      item.cantidad++;
    }
  }

  quitar(item:any){
    if(item.cantidad > 0){
      item.cantidad--;
    }
  }

  totalItems(){
    return this.medicamentos.reduce(
      (total:any, item:any) => total + item.cantidad, 0
    );
  }
}