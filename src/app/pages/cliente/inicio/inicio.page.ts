import { Component, OnInit, NgZone, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonButton, IonIcon,
  AlertController, ToastController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  carOutline, gridOutline, cartOutline,
  clipboardOutline, bicycleOutline, sparklesOutline,
  timeOutline, checkmarkCircleOutline, personOutline,
  logOutOutline, lockClosedOutline, notificationsOutline,
  informationCircleOutline, closeOutline, settingsOutline
} from 'ionicons/icons';
import { Auth, signOut, updatePassword } from '@angular/fire/auth';
import { Firestore, doc, getDoc, collection, onSnapshot, query, where } from '@angular/fire/firestore';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton, IonIcon, CommonModule, FormsModule]
})
export class InicioPage implements OnInit {

  public router  = inject(Router);
  private auth   = inject(Auth);
  private fs     = inject(Firestore);
  private ngZone = inject(NgZone);
  private alertCtrl = inject(AlertController);
  private toastCtrl = inject(ToastController);

  nombreUsuario  = '';
  correoUsuario  = '';
  totalCarrito   = 0;
  ultimoPedido: any = null;
  mostrarAjustes = false;
  notificaciones = true;

  accesos = [
    { icono: 'grid-outline',      label: 'Catálogo',    sub: 'Ver productos',   ruta: '/cliente/catalogo',    color: '#e1f5ee', iconColor: '#0d8a91' },
    { icono: 'cart-outline',      label: 'Carrito',     sub: 'Mi selección',    ruta: '/cliente/carrito',     color: '#e6f1fb', iconColor: '#185FA5' },
    { icono: 'clipboard-outline', label: 'Mis pedidos', sub: 'Ver historial',   ruta: '/cliente/mis-pedidos', color: '#faeeda', iconColor: '#854F0B' },
    { icono: 'bicycle-outline',   label: 'Rastrear',    sub: 'Estado en vivo',  ruta: '/cliente/mis-pedidos', color: '#fbeaf0', iconColor: '#993556' },
  ];

  constructor() {
    addIcons({
      carOutline, gridOutline, cartOutline,
      clipboardOutline, bicycleOutline, sparklesOutline,
      timeOutline, checkmarkCircleOutline, personOutline,
      logOutOutline, lockClosedOutline, notificationsOutline,
      informationCircleOutline, closeOutline, settingsOutline
    });
  }

  async ngOnInit() {
    const uid = this.auth.currentUser?.uid;
    if (!uid) return;

    const snap = await getDoc(doc(this.fs, `usuarios/${uid}`));
    if (snap.exists()) {
      this.nombreUsuario = snap.data()['nombre']?.split(' ')[0] || 'Cliente';
      this.correoUsuario = snap.data()['email'] || '';
    }

    const q = query(collection(this.fs, 'pedidos'), where('uid', '==', uid));
    onSnapshot(q, snapshot => {
      this.ngZone.run(() => {
        const todos = snapshot.docs.map(d => ({ id: d.id, ...d.data() as any }));
        const activos = todos.filter(p => p.estado !== 'Entregado' && p.estado !== 'Cancelado');
        this.ultimoPedido = activos.length > 0 ? activos[activos.length - 1] : null;
      });
    });
  }

  abrirAjustes() {
    this.mostrarAjustes = true;
  }

  cerrarAjustes() {
    this.mostrarAjustes = false;
  }

  async cerrarSesion() {
    const alert = await this.alertCtrl.create({
      header: 'Cerrar sesión',
      message: '¿Estás seguro que deseas salir?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Salir',
          handler: async () => {
            await signOut(this.auth);
            this.router.navigate(['/auth/login']);
          }
        }
      ]
    });
    await alert.present();
  }

  async cambiarPassword() {
    const alert = await this.alertCtrl.create({
      header: 'Cambiar contraseña',
      inputs: [
        { name: 'nueva', type: 'password', placeholder: 'Nueva contraseña' },
        { name: 'confirmar', type: 'password', placeholder: 'Confirmar contraseña' }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: async (data) => {
            if (data.nueva !== data.confirmar) {
              this.mostrarToast('Las contraseñas no coinciden', 'danger');
              return false;
            }
            if (data.nueva.length < 6) {
              this.mostrarToast('Mínimo 6 caracteres', 'danger');
              return false;
            }
            try {
              await updatePassword(this.auth.currentUser!, data.nueva);
              this.mostrarToast('Contraseña actualizada', 'success');
            } catch (e) {
              this.mostrarToast('Error al cambiar contraseña', 'danger');
            }
            return true;
          }
        }
      ]
    });
    await alert.present();
  }

  async mostrarSobreNosotros() {
  const alert = await this.alertCtrl.create({
    header: 'Farmasonitas',
    message: 'Botica Farmasonitas E.I.R.L.\n\n📍 Comas, Lima, Perú\n🕐 Lunes a Sábado: 8am - 9pm\n📞 Contáctanos para delivery\n\nTu salud es nuestra prioridad.',
    buttons: ['Cerrar']
  });
  await alert.present();
}

  async mostrarToast(mensaje: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 2000,
      color: color,
      position: 'top'
    });
    await toast.present();
  }

  colorEstado(estado: string) {
    switch (estado) {
      case 'Pendiente':  return '#f59e0b';
      case 'Preparando': return '#3b82f6';
      case 'En camino':  return '#8b5cf6';
      default:           return '#888';
    }
  }

  iconoEstado(estado: string) {
    switch (estado) {
      case 'Pendiente':  return 'time-outline';
      case 'Preparando': return 'sparkles-outline';
      case 'En camino':  return 'bicycle-outline';
      default:           return 'time-outline';
    }
  }
}