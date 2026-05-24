import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  medicamentos: any[] = [];

  getPedido(): any[] {
    return this.medicamentos.filter(item => item.cantidad > 0);
  }

  total(): number {
    return this.getPedido().reduce(
      (acc, item) => acc + (item.precio * item.cantidad), 0
    );
  }

  eliminar(item: any) {
    item.cantidad = 0;
  }

  vaciar() {
    this.medicamentos.forEach(item => item.cantidad = 0);
  }
}