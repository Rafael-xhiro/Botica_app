import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
  IonContent, IonButton, IonInput,
  IonItem, IonLabel, IonCard,
  IonCardContent, IonIcon,
  AlertController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { arrowBackOutline } from 'ionicons/icons';
import { Medicamentos, Medicamento } from '../../../core/services/medicamentos';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    IonContent, IonButton, IonInput,
    IonItem, IonLabel, IonCard,
    IonCardContent, IonIcon
  ]
})
export class ProductosPage implements OnInit {

  private alertCtrl = inject(AlertController);

  editando = false;
  productoEditando: Medicamento | null = null;
  nuevoProducto: Medicamento = { nombre: '', precio: 1, stock: 1, categoria: '', imagen: '' };
  productos: Medicamento[] = [];

  constructor(private medicamentosService: Medicamentos) {
    addIcons({ arrowBackOutline });
  }

  ngOnInit() {
    this.medicamentosService.obtenerTodos().subscribe(lista => {
      this.productos = lista;
    });
  }

  aumentarPrecio() { this.nuevoProducto.precio++; }
  disminuirPrecio() { if (this.nuevoProducto.precio > 1) this.nuevoProducto.precio--; }
  aumentarStock() { this.nuevoProducto.stock++; }
  disminuirStock() { if (this.nuevoProducto.stock > 1) this.nuevoProducto.stock--; }

  async agregarProducto() {
    if (!this.nuevoProducto.nombre || !this.nuevoProducto.categoria || !this.nuevoProducto.imagen) {
      alert('Complete todos los campos');
      return;
    }
    if (this.editando && this.productoEditando?.id) {
      await this.medicamentosService.editar(this.productoEditando.id, {
        nombre: this.nuevoProducto.nombre,
        precio: this.nuevoProducto.precio,
        stock: this.nuevoProducto.stock,
        categoria: this.nuevoProducto.categoria,
        imagen: this.nuevoProducto.imagen
      });
      this.cancelarEdicion();
    } else {
      await this.medicamentosService.agregar(this.nuevoProducto);
    }
    this.nuevoProducto = { nombre: '', precio: 1, stock: 1, categoria: '', imagen: '' };
  }

  async confirmarEliminar(producto: Medicamento) {
    const alert = await this.alertCtrl.create({
      header: 'Eliminar producto',
      message: `¿Seguro que deseas eliminar "${producto.nombre}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => this.eliminarProducto(producto) }
      ]
    });
    await alert.present();
  }

  async eliminarProducto(producto: Medicamento) {
    if (producto.id) await this.medicamentosService.eliminar(producto.id);
  }

  editarProducto(producto: Medicamento) {
    this.editando = true;
    this.productoEditando = producto;
    this.nuevoProducto = { ...producto };
  }

  cancelarEdicion() {
    this.editando = false;
    this.productoEditando = null;
    this.nuevoProducto = { nombre: '', precio: 1, stock: 1, categoria: '', imagen: '' };
  }

  async aumentarStockProducto(producto: Medicamento) {
    if (producto.id) {
      await this.medicamentosService.actualizarStock(producto.id, producto.stock + 1);
    }
  }

  async reducirStock(producto: Medicamento) {
    if (producto.stock > 0 && producto.id) {
      await this.medicamentosService.actualizarStock(producto.id, producto.stock - 1);
    }
  }
}