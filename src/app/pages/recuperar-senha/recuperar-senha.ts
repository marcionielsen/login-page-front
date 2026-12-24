import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DefaultLoginLayout } from '../../components/default-login-layout/default-login-layout';

@Component({
  imports: [FormsModule, RouterLink, DefaultLoginLayout],
  selector: 'app-recuperar-senha',
  styleUrls: ['../login/login.scss', '../login/login-responsivo.scss', './recuperar-senha.scss'],
  templateUrl: './recuperar-senha.html',
})
export class RecuperarSenha {
  email = '';

  public CAMPO_EMAIL_OBRIGATORIO: string = 'O campo Email é obrigatório.';
  public CAMPO_EMAIL_INVALIDO: string = 'O Email está com o formato inválido.';

  submit(form: NgForm): void {
    if (form.invalid) {
      return;
    }
    // The visual prototype is complete; request the recovery link from the backend here.
  }
}
