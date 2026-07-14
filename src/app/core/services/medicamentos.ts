import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  onSnapshot
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Medicamento {
  id?: string;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  imagen: string;
}

@Injectable({ providedIn: 'root' })
export class Medicamentos {

  private firestore = inject(Firestore);

  obtenerTodos(): Observable<Medicamento[]> {
    return new Observable(observer => {
      const col = collection(this.firestore, 'medicamentos');
      const unsub = onSnapshot(col, snapshot => {
        const lista = snapshot.docs.map(d => ({
          id: d.id,
          ...d.data()
        })) as Medicamento[];
        observer.next(lista);
      }, error => observer.error(error));
      return () => unsub();
    });
  }

  agregar(medicamento: Medicamento) {
    const col = collection(this.firestore, 'medicamentos');
    return addDoc(col, medicamento);
  }

  editar(id: string, cambios: Partial<Medicamento>) {
    const ref = doc(this.firestore, 'medicamentos', id);
    return updateDoc(ref, cambios);
  }

  eliminar(id: string) {
    const ref = doc(this.firestore, 'medicamentos', id);
    return deleteDoc(ref);
  }

  actualizarStock(id: string, nuevoStock: number) {
    const ref = doc(this.firestore, 'medicamentos', id);
    return updateDoc(ref, { stock: nuevoStock });
  }
}