import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonItem, IonInput, IonButton, IonIcon,
  IonSpinner, LoadingController, AlertController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { medical, mailOutline, lockClosedOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, IonItem, IonInput, IonButton, IonIcon, IonSpinner, FormsModule],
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
    addIcons({ medical, mailOutline, lockClosedOutline, eyeOutline, eyeOffOutline });
  }

  async login() {
    if (!this.email || !this.password) {
      this.mostrarError('Por favor completa todos los campos.');
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Iniciando sesión...',
      spinner: 'crescent'
    });
    await loading.present();

    try {
      const resultado = await signInWithEmailAndPassword(
        this.auth, this.email, this.password
      );

      const uid = resultado.user.uid;
      const docRef = doc(this.firestore, `usuarios/${uid}`);
      const docSnap = await getDoc(docRef);

      await loading.dismiss();

      if (docSnap.exists()) {
        const datos = docSnap.data();
        const rol = datos['rol'];

        if (rol === 'admin') {
          this.router.navigate(['/admin/dashboard']);
        } else if (rol === 'repartidor') {
          this.router.navigate(['/repartidor/entregas']);
        } else {
          this.router.navigate(['/cliente/inicio']);
        }
      } else {
        this.router.navigate(['/cliente/inicio']);
      }

    } catch (error: any) {
      await loading.dismiss();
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
        return 'El correo no es válido.';
      case 'auth/too-many-requests':
        return 'Demasiados intentos. Intenta más tarde.';
      default:
        return 'Ocurrió un error. Intenta de nuevo.';
    }
  }

  irARegistro() {
    this.router.navigate(['/auth/registro']);
  }
}