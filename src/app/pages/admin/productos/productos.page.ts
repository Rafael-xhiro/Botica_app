import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonButton,
  IonInput,
  IonItem,
  IonLabel,
  IonCard,
  IonCardContent,
  IonIcon
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonButton,
    IonInput,
    IonItem,
    IonLabel,
    IonCard,
    IonCardContent,
    IonIcon
  ]
})
export class ProductosPage {

  editando = false;
  productoEditando: any = null;

  nuevoProducto = {
    nombre: '',
    precio: 1,
    stock: 1,
    categoria: '',
    imagen: ''
  };

  productos = [
    {
      nombre: 'Paracetamol',
      precio: 10,
      stock: 5,
      categoria: 'Analgésico',
      imagen: 'https://cdn-icons-png.flaticon.com/512/4320/4320371.png'
    },
    {
      nombre: 'Ibuprofeno',
      precio: 15,
      stock: 20,
      categoria: 'Antiinflamatorio',
      imagen: 'https://cdn-icons-png.flaticon.com/512/4320/4320371.png'
    }
  ];

  aumentarPrecio() {
    this.nuevoProducto.precio++;
  }

  disminuirPrecio() {
    if (this.nuevoProducto.precio > 1) {
      this.nuevoProducto.precio--;
    }
  }

  aumentarStock() {
    this.nuevoProducto.stock++;
  }

  disminuirStock() {
    if (this.nuevoProducto.stock > 1) {
      this.nuevoProducto.stock--;
    }
  }

  agregarProducto() {

    if (
      !this.nuevoProducto.nombre ||
      !this.nuevoProducto.categoria ||
      !this.nuevoProducto.imagen
    ) {
      alert('Complete todos los campos');
      return;
    }

    if (this.editando) {

      this.productoEditando.nombre = this.nuevoProducto.nombre;
      this.productoEditando.precio = this.nuevoProducto.precio;
      this.productoEditando.stock = this.nuevoProducto.stock;
      this.productoEditando.categoria = this.nuevoProducto.categoria;
      this.productoEditando.imagen = this.nuevoProducto.imagen;

      this.editando = false;
      this.productoEditando = null;

    } else {

      this.productos.push({
        ...this.nuevoProducto
      });

    }

    this.nuevoProducto = {
      nombre: '',
      precio: 1,
      stock: 1,
      categoria: '',
      imagen: ''
    };
  }

  eliminarProducto(index: number) {
    this.productos.splice(index, 1);
  }

  editarProducto(producto: any) {

    this.editando = true;
    this.productoEditando = producto;

    this.nuevoProducto = {
      nombre: producto.nombre,
      precio: producto.precio,
      stock: producto.stock,
      categoria: producto.categoria,
      imagen: producto.imagen
    };
  }
}