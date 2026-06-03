import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonItem,
  IonInput,
  IonButton,
  IonIcon,
  IonSpinner,
  LoadingController,
  AlertController
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  medical,
  mailOutline,
  lockClosedOutline,
  eyeOutline,
  eyeOffOutline
} from 'ionicons/icons';

import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonItem,
    IonInput,
    IonButton,
    IonIcon,
    IonSpinner,
    FormsModule
  ]
})
export class LoginPage {

  private auth = inject(Auth);
  private firestore = inject(Firestore);
  private router = inject(Router);
  private loadingCtrl = inject(LoadingController);
  private alertCtrl = inject(AlertController);

  email = '';
  password = '';
  verPassword = false;

  constructor() {
    addIcons({
      medical,
      mailOutline,
      lockClosedOutline,
      eyeOutline,
      eyeOffOutline
    });
  }

  async login() {

    if (!this.email || !this.password) {
      this.mostrarError('Completa todos los campos.');
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Iniciando sesión...',
      spinner: 'crescent'
    });

    await loading.present();

    try {

      const result = await signInWithEmailAndPassword(
        this.auth,
        this.email,
        this.password
      );

      const uid = result.user.uid;

      console.log('UID LOGIN:', uid);

      const userRef = doc(this.firestore, 'Usuarios', uid);
const userSnap = await getDoc(userRef);

if (!userSnap.exists()) {
  console.log("Usuario no encontrado");
  return;
}

const rol = (userSnap.data() as any)?.rol;

if (rol === 'admin') {
  this.router.navigate(['/admin/dashboard']);
} else {
  this.router.navigate(['/cliente/inicio']);
}
      await loading.dismiss();

      console.log('ROL:', rol);

      if (rol === 'admin') {
        this.router.navigate(['/admin/dashboard']);

      } else if (rol === 'repartidor') {
        this.router.navigate(['/repartidor/entregas']);

      } else {
        this.router.navigate(['/cliente/inicio']);
      }

    } catch (error: any) {

      await loading.dismiss();

      console.error('ERROR LOGIN:', error);

      this.mostrarError(this.traducirError(error.code));
    }
  }

  async mostrarError(mensaje: string) {

    const alert = await this.alertCtrl.create({
      header: 'Error',
      message: mensaje,
      buttons: ['OK']
    });

    await alert.present();
  }

  traducirError(codigo: string): string {

    switch (codigo) {

      case 'auth/user-not-found':
        return 'No existe una cuenta con ese correo.';

      case 'auth/wrong-password':
        return 'Contraseña incorrecta.';

      case 'auth/invalid-email':
        return 'Correo inválido.';

      case 'auth/invalid-credential':
        return 'Correo o contraseña incorrectos.';

      case 'auth/too-many-requests':
        return 'Demasiados intentos. Intenta más tarde.';

      default:
        return 'Error inesperado.';
    }
  }

  irARegistro() {
    this.router.navigate(['/auth/registro']);
  }
}