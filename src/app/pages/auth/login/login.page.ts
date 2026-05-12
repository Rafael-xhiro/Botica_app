import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonItem, IonInput, IonButton, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { medical, mailOutline, lockClosedOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, IonItem, IonInput, IonButton, IonIcon, FormsModule],
})
export class LoginPage {
  email = '';
  password = '';

  constructor(private router: Router) {
    addIcons({ medical, mailOutline, lockClosedOutline });
  }

  login() {
    // Por ahora navega directo, luego conectamos Firebase
    this.router.navigate(['/cliente/inicio']);
  }

  irARegistro() {
    this.router.navigate(['/auth/registro']);
  }
}