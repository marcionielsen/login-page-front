import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DefaultLoginLayout } from '../../components/default-login-layout/default-login-layout';

@Component({
  imports: [FormsModule, DefaultLoginLayout],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  email = '';
  password = '';
  remember = false;
  passwordVisible = false;

  togglePassword(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  submit(): void {
    // The visual prototype is complete; add authentication handling here.
  }
}
