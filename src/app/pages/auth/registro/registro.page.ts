import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonItem, IonInput, IonButton, IonIcon,
  LoadingController, AlertController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { medical, mailOutline, lockClosedOutline, personOutline, eyeOutline, eyeOffOutline } from 'ionicons/icons';
import { Auth, createUserWithEmailAndPassword, updateProfile } from '@angular/fire/auth';
import { Firestore, doc, setDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: true,
  imports: [IonContent, IonItem, IonInput, IonButton, IonIcon, FormsModule],
})
export class RegistroPage {
  private auth = inject(Auth);
  private firestore = inject(Firestore);
  private router = inject(Router);
  private loadingCtrl = inject(LoadingController);
  private alertCtrl = inject(AlertController);

  nombre = '';
  email = '';
  password = '';
  confirmar = '';
  verPassword = false;
  verConfirmar = false;

  constructor() {
    addIcons({ medical, mailOutline, lockClosedOutline, personOutline, eyeOutline, eyeOffOutline });
  }

  async registro() {
    if (!this.nombre || !this.email || !this.password || !this.confirmar) {
      this.mostrarError('Por favor completa todos los campos.');
      return;
    }

    if (this.password !== this.confirmar) {
      this.mostrarError('Las contraseñas no coinciden.');
      return;
    }

    if (this.password.length < 6) {
      this.mostrarError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Creando cuenta...',
      spinner: 'crescent'
    });
    await loading.present();

    try {
  const resultado = await createUserWithEmailAndPassword(
    this.auth, this.email, this.password
  );

  const uid = resultado.user.uid;

  await setDoc(doc(this.firestore, `usuarios/${uid}`), {
    nombre: this.nombre,
    email: this.email,
    rol: 'cliente',
    fechaRegistro: new Date()
  });

  // ← AGREGA ESTA LÍNEA
  await updateProfile(resultado.user, { displayName: this.nombre });

  await loading.dismiss();
  this.mostrarExito();

} catch (error: any) {
      await loading.dismiss();
      this.mostrarError(this.traducirError(error.code));
    }
  }

  async mostrarExito() {
    const alert = await this.alertCtrl.create({
      header: '¡Cuenta creada!',
      message: 'Tu cuenta fue creada exitosamente.',
      buttons: [{
        text: 'Iniciar sesión',
        handler: () => this.router.navigate(['/auth/login'])
      }]
    });
    await alert.present();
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
      case 'auth/email-already-in-use':
        return 'Este correo ya está registrado.';
      case 'auth/invalid-email':
        return 'El correo no es válido.';
      case 'auth/weak-password':
        return 'La contraseña es muy débil.';
      default:
        return 'Ocurrió un error. Intenta de nuevo.';
    }
  }

  irALogin() {
    this.router.navigate(['/auth/login']);
  }
}