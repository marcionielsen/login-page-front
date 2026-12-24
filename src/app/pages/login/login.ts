import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { DefaultLoginLayout } from '../../components/default-login-layout/default-login-layout';

@Component({
  imports: [FormsModule, RouterLink, DefaultLoginLayout],
  selector: 'app-login',
  styleUrls: ['./login.scss', './login-responsivo.scss'],
  templateUrl: './login.html',
})
export class Login {
  email = '';
  password = '';
  remember = false;
  passwordVisible = false;

  public CAMPO_EMAIL_OBRIGATORIO: string = 'O campo Email é obrigatório.';
  public CAMPO_EMAIL_INVALIDO: string = 'O Email está com o formato inválido.';
  public CAMPO_SENHA_OBRIGATORIO: string = 'O campo Senha é obrigatório.';

  togglePassword(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  submit(form: NgForm): void {
    if (form.invalid) {
      return;
    }
    // The visual prototype is complete; add authentication handling here.
  }
}
